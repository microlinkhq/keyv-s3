'use strict'

const { createServer } = require('http')
const { once } = require('events')
const test = require('ava').default

const KeyvS3 = require('..')

const createStore = async (t, handler) => {
  const server = createServer(handler).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.teardown(() => server.close())
  const keyv = new KeyvS3({ namespace: 'bucket', gotOpts: { retry: 0 } })
  keyv.fileUrl = filename =>
    `http://127.0.0.1:${server.address().port}/${filename}`
  return keyv
}

test('read a stored value', async t => {
  const keyv = await createStore(t, (req, res) =>
    res.end(JSON.stringify({ path: req.url }))
  )
  t.deepEqual(await keyv.get('foo'), { path: '/foo.json' })
})

test('an expired value is undefined', async t => {
  const keyv = await createStore(t, (_, res) => {
    res.setHeader('expires', new Date(0).toUTCString())
    res.end('{}')
  })
  t.is(await keyv.get('foo'), undefined)
})

for (const statusCode of [403, 404, 520, 530]) {
  test(`a ${statusCode} is a missing key`, async t => {
    const keyv = await createStore(t, (_, res) => {
      res.statusCode = statusCode
      res.end('<Error/>')
    })
    t.is(await keyv.get('foo'), undefined)
  })
}

test('any other error is thrown', async t => {
  const keyv = await createStore(t, (_, res) => {
    res.statusCode = 500
    res.end('<Error/>')
  })
  const error = await t.throwsAsync(keyv.get('foo'))
  t.is(error.response.statusCode, 500)
})
