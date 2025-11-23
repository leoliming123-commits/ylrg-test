import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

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

    const { code, sessionToken } = await req.json();

    if (!code) {
      return new Response(
        JSON.stringify({ error: '请提供激活码' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 查询激活码
    const { data: accessCode, error: fetchError } = await supabase
      .from('access_codes')
      .select('*')
      .eq('code', code)
      .maybeSingle();

    if (fetchError) {
      return new Response(
        JSON.stringify({ error: '查询失败' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    if (!accessCode) {
      return new Response(
        JSON.stringify({ error: '激活码不存在' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 检查是否已过期
    if (accessCode.expires_at && new Date(accessCode.expires_at) < new Date()) {
      return new Response(
        JSON.stringify({ error: '激活码已过期' }),
        {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 检查是否已使用
    if (accessCode.is_used && accessCode.session_token !== sessionToken) {
      return new Response(
        JSON.stringify({ error: '激活码已被使用' }),
        {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // 首次使用：更新激活码状态
    if (!accessCode.is_used) {
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 24);

      const { error: updateError } = await supabase
        .from('access_codes')
        .update({
          is_used: true,
          used_at: new Date().toISOString(),
          first_access_at: new Date().toISOString(),
          expires_at: expiresAt.toISOString(),
          session_token: sessionToken,
        })
        .eq('id', accessCode.id);

      if (updateError) {
        return new Response(
          JSON.stringify({ error: '更新失败' }),
          {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }
    }

    return new Response(
      JSON.stringify({ success: true, message: '激活码验证成功' }),
      {
        status: 200,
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