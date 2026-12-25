'use strict'

const test = require('ava').default
const got = require('got').default

const KeyvS3 = require('..')

test('provide `got`', t => {
  const myGot = got.extend({ retry: { limit: 1 } })
  myGot.foo = 'bar'

  const keyvS3 = new KeyvS3({ got: myGot })
  t.is(keyvS3.got.foo, 'bar')
})

test('provide `gotOpts`', t => {
  const gotOpts = { timeout: { request: 1000 } }
  const keyvS3 = new KeyvS3({ gotOpts })
  t.is(keyvS3.got.defaults.options.timeout.request, 1000)
})

test('mimic `gotOpts` with specific `s3client` options', t => {
  const gotOpts = {}
  const keyvS3 = new KeyvS3({
    gotOpts,
    maxAttempts: 3,
    requestHandler: {
      socketTimeout: 1000
    }
  })

  t.is(Object.keys(gotOpts).length, 0)
  t.is(keyvS3.got.defaults.options.retry.limit, 3)
  t.is(keyvS3.got.defaults.options.timeout.request, 1000)
})

test('accept numbers in `gotOpts`', t => {
  const keyvS3 = new KeyvS3({ gotOpts: { retry: 1, timeout: 1000 } })
  t.is(keyvS3.got.defaults.options.retry.limit, 1)
  t.is(keyvS3.got.defaults.options.timeout.request, 1000)
})

test('accept objects in `gotOpts`', t => {
  const keyvS3 = new KeyvS3({ gotOpts: { retry: { limit: 5 } } })
  t.is(keyvS3.got.defaults.options.retry.limit, 5)
})

test('`s3client` options take precedence over `gotOpts`', t => {
  const keyvS3 = new KeyvS3({
    gotOpts: { retry: 1, timeout: 2000 },
    maxAttempts: 3,
    requestHandler: { socketTimeout: 1000 }
  })
  t.is(keyvS3.got.defaults.options.retry.limit, 3)
  t.is(keyvS3.got.defaults.options.timeout.request, 1000)
})

test('keep the `got` defaults when nothing is given', t => {
  const { retry, timeout } = new KeyvS3({}).got.defaults.options
  t.is(retry.limit, 2)
  t.is(timeout.request, undefined)
})
