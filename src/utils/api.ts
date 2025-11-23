const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

export async function verifyActivationCode(code: string, sessionToken: string): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/verify-code`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code, sessionToken }),
    });

    const data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.error || '验证失败' };
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

export async function adminLogin(password: string): Promise<boolean> {
  return password === 'admin123';
}

export async function generateCodes(password: string, count: number): Promise<any> {
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${password}`,
      },
      body: JSON.stringify({ count }),
    });

    return await response.json();
  } catch (error) {
    return { success: false, error: '网络错误' };
  }
}

export async function getCodesList(password: string): Promise<any> {
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-api/list`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${password}`,
      },
    });

    return await response.json();
  } catch (error) {
    return { success: false, error: '网络错误' };
  }
}

export async function deleteCode(password: string, id: string): Promise<any> {
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-api/delete`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${password}`,
      },
      body: JSON.stringify({ id }),
    });

    return await response.json();
  } catch (error) {
    return { success: false, error: '网络错误' };
  }
}

export async function getStats(password: string): Promise<any> {
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/admin-api/stats`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${password}`,
      },
    });

    return await response.json();
  } catch (error) {
    return { success: false, error: '网络错误' };
  }
}
