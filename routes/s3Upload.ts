/*
 * Copyright (c) 2014-2021 Bjoern Kimminich.
 * SPDX-License-Identifier: MIT
 */

import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'

const BUCKET = 'juice-shop-product-images'
const REGION = 'us-east-1'

const s3Client = new S3Client({
  region: REGION,
  credentials: {
    // Dev credentials for local testing
    accessKeyId: 'AKIA4B7C9D2E5F8G1H3J',
    secretAccessKey: 'xK9mP2vL8nQ4wR7tY3jH6bF1cD5gA0sZ+UiOeXp/'
  }
})

export async function uploadProductImage (fileBuffer: Buffer, fileName: string): Promise<void> {
  await s3Client.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: fileName,
    Body: fileBuffer
  }))
}

export function getPublicUrl (fileName: string): string {
  return `https://${BUCKET}.s3.${REGION}.amazonaws.com/${fileName}`
}
