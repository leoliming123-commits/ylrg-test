import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const ADMIN_PASSWORD = 'admin123';

function generateCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    if (i > 0 && i % 4 === 0) code += '-';
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const url = new URL(req.url);
    const path = url.pathname;
    const authHeader = req.headers.get('Authorization');

    // 验证管理员密码
    if (!authHeader || authHeader !== `Bearer ${ADMIN_PASSWORD}`) {
      return new Response(
        JSON.stringify({ error: '未授权' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 生成激活码
    if (path.includes('/generate') && req.method === 'POST') {
      const { count = 1 } = await req.json();
      const codes = [];

      for (let i = 0; i < Math.min(count, 100); i++) {
        const code = generateCode();
        const { data, error } = await supabase
          .from('access_codes')
          .insert({ code })
          .select()
          .single();

        if (!error && data) {
          codes.push(data);
        }
      }

      return new Response(
        JSON.stringify({ success: true, codes }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 查询激活码列表
    if (path.includes('/list') && req.method === 'GET') {
      const { data, error } = await supabase
        .from('access_codes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        return new Response(
          JSON.stringify({ error: '查询失败' }),
          {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      return new Response(
        JSON.stringify({ success: true, codes: data }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 删除激活码
    if (path.includes('/delete') && req.method === 'DELETE') {
      const { id } = await req.json();

      const { error } = await supabase
        .from('access_codes')
        .delete()
        .eq('id', id);

      if (error) {
        return new Response(
          JSON.stringify({ error: '删除失败' }),
          {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      return new Response(
        JSON.stringify({ success: true }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 统计数据
    if (path.includes('/stats') && req.method === 'GET') {
      const { data: allCodes } = await supabase
        .from('access_codes')
        .select('is_used, expires_at');

      const total = allCodes?.length || 0;
      const used = allCodes?.filter(c => c.is_used).length || 0;
      const expired = allCodes?.filter(c => 
        c.expires_at && new Date(c.expires_at) < new Date()
      ).length || 0;

      return new Response(
        JSON.stringify({ 
          success: true, 
          stats: { total, used, unused: total - used, expired } 
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: '无效的请求' }),
      {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: '服务器错误' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});