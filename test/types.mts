import KeyvS3 from '../index.js'
import { S3Client } from '@aws-sdk/client-s3'
import type { DeleteObjectOptions, KeyvS3Class, KeyvS3Options, PutObjectOptions } from '../index.js'

const options: KeyvS3Options = {
  namespace: 'c.microlink.io',
  hostname: 'c.microlink.io',
  ttl: 60_000,
  s3client: new S3Client({ region: 'us-east-1' })
}
const numericGotOptions: KeyvS3Options = { namespace: 'bucket', gotOpts: { retry: 1, timeout: 1000 } }
const objectGotOptions: KeyvS3Options = { namespace: 'bucket', gotOpts: { retry: { limit: 1 }, timeout: { request: 1000 }, followRedirect: false } }
// @ts-expect-error got types resolve to real types rather than any
const invalidGotOptions: KeyvS3Options = { namespace: 'bucket', gotOpts: { retry: 'twice' } }
const putOptions: PutObjectOptions = { ACL: 'private' }
const deleteOptions: DeleteObjectOptions = { Bucket: 'c.microlink.io' }

const store: KeyvS3Class = new KeyvS3(options)
const url: string = store.fileUrl(store.filename('key'))
const stored: Promise<boolean> = store.set('key', { url }, 1000, putOptions)
const removed: Promise<boolean> = store.delete('key', deleteOptions)
const value: Promise<unknown> = store.get('key')

// @ts-expect-error module.exports is the class itself, it has no `default` property
console.log(KeyvS3.default, stored, removed, value, numericGotOptions, objectGotOptions, invalidGotOptions)
