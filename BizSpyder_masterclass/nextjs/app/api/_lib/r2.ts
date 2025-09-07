
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
const accountId = process.env.R2_ACCOUNT_ID!
const bucket = process.env.R2_BUCKET!
const accessKeyId = process.env.R2_ACCESS_KEY_ID!
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY!
export const r2 = new S3Client({ region: 'auto', endpoint: `https://${accountId}.r2.cloudflarestorage.com`, credentials: { accessKeyId, secretAccessKey }, })
export async function presign(key: string, expiresIn = 60 * 5) {
  const cmd = new GetObjectCommand({ Bucket: bucket, Key: key })
  return await getSignedUrl(r2, cmd, { expiresIn })
}
