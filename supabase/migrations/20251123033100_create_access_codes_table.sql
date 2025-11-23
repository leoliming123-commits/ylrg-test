/*
  # 依恋人格测试系统 - 激活码管理表

  ## 数据表说明
  创建激活码管理系统所需的数据表

  ## 新建表
  - `access_codes` - 激活码表
    - `id` (uuid, 主键) - 记录唯一标识
    - `code` (text, 唯一) - 激活码字符串
    - `is_used` (boolean, 默认 false) - 是否已使用
    - `used_at` (timestamptz, 可为空) - 使用时间
    - `session_token` (text, 可为空) - 会话标识符
    - `first_access_at` (timestamptz, 可为空) - 首次访问时间
    - `created_at` (timestamptz, 默认当前时间) - 创建时间
    - `expires_at` (timestamptz) - 过期时间（首次使用后24小时）

  ## 索引
  - 在 `code` 字段上创建唯一索引以提高查询性能
  - 在 `is_used` 和 `expires_at` 字段上创建组合索引用于查询未使用和未过期的激活码

  ## 安全策略
  1. 启用行级安全 (RLS)
  2. 管理员可以进行所有操作（通过 Edge Function 验证）
  3. 普通用户只能验证激活码（通过 Edge Function）
*/

-- 创建激活码表
CREATE TABLE IF NOT EXISTS access_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  is_used boolean DEFAULT false NOT NULL,
  used_at timestamptz,
  session_token text,
  first_access_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- 创建索引提升查询性能
CREATE INDEX IF NOT EXISTS idx_access_codes_code ON access_codes(code);
CREATE INDEX IF NOT EXISTS idx_access_codes_status ON access_codes(is_used, expires_at);

-- 启用行级安全
ALTER TABLE access_codes ENABLE ROW LEVEL SECURITY;

-- 创建策略：允许通过 service role 进行所有操作
-- 注意：实际的访问控制通过 Edge Function 实现
CREATE POLICY "Allow service role full access"
  ON access_codes
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- 添加注释
COMMENT ON TABLE access_codes IS '依恋人格测试激活码表';
COMMENT ON COLUMN access_codes.code IS '激活码字符串（唯一）';
COMMENT ON COLUMN access_codes.is_used IS '激活码是否已被使用';
COMMENT ON COLUMN access_codes.used_at IS '激活码使用时间';
COMMENT ON COLUMN access_codes.session_token IS '用户会话标识';
COMMENT ON COLUMN access_codes.first_access_at IS '首次访问时间';
COMMENT ON COLUMN access_codes.expires_at IS '过期时间（首次使用后24小时）';
COMMENT ON COLUMN access_codes.created_at IS '激活码创建时间';