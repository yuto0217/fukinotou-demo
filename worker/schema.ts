/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておくプラン（公式サイトの料金表、2025年4月改定。すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, desc_ja, desc_en, sort_order) VALUES
    ('breakfast', 'western', 7500, '1泊朝食付き', 'Bed and breakfast',
      '朝食付きのプランです。料金は2名以上で1室をご利用の場合の大人1名の料金です。',
      'Includes breakfast. The price is per adult when two or more guests share a room.', 10),
    ('dinner', 'western', 9900, '1泊2食付き', 'Dinner and breakfast',
      '夕食付きは、ご相談のうえでお受けしています（お受けできない場合もございます）。料金は2名以上で1室をご利用の場合の大人1名の料金です。',
      'Dinner is available by arrangement only and may not always be possible. The price is per adult when two or more guests share a room.', 20)`,
  // 2026年12月21日のレビューで直した（すでに入っている見本のプランにも効くよう、元の文のままのときだけ書き換える）
  // 朝食付きの説明を、プラン名の言い直しでない文にする
  `UPDATE plans SET desc_ja = '原村の高原野菜を使った朝食が付きます。料金は、2名以上で1室をご利用の場合の、大人1名あたりです。',
    desc_en = 'Breakfast made with Hara Village highland vegetables. The price is per adult when two or more guests share a room.'
    WHERE id = 'breakfast' AND desc_ja = '朝食付きのプランです。料金は2名以上で1室をご利用の場合の大人1名の料金です。'`,
  // 夕食は「ご相談」（受けられない場合もある）のため、2食付きはネットの予約から外す（宿泊プランのページの注記で、お電話での相談を案内する）
  `UPDATE plans SET active = 0 WHERE id = 'dinner' AND active = 1 AND price = 9900 AND updated_at IS NULL`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}
