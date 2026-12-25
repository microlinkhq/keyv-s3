# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## 3.0.0 (2026-12-25)


### ⚠ BREAKING CHANGES

* needs Node.js 22.12 or later, and `got` and `gotOpts` follow got 16.

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>

* fix(types): accept numeric gotOpts and resolve got types under node16

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* test: lock got defaults when no option is given

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* fix(types): keep declarations parsing on TypeScript 5.2

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

### Features

* move to got 16 ([#60](https://github.com/microlinkhq/keyv-s3/issues/60)) ([ca8b7b3](https://github.com/microlinkhq/keyv-s3/commit/ca8b7b3209ea797c7d2abae28303a13fe3bc709e))

### 2.0.10 (2026-12-10)

### 2.0.9 (2026-10-29)


### Bug Fixes

* declare the real minimum Node.js version ([#55](https://github.com/microlinkhq/keyv-s3/issues/55)) ([78d449a](https://github.com/microlinkhq/keyv-s3/commit/78d449a7978b3fd3a7ded69f8168900b8ccb42e0))

### 2.0.8 (2026-09-17)


### Bug Fixes

* use @kikobeats/got to support Node.js 24.20 ([#53](https://github.com/microlinkhq/keyv-s3/issues/53)) ([0db9942](https://github.com/microlinkhq/keyv-s3/commit/0db994201eddb17e01196d291602d2f2d8a81509)), closes [nodejs/node#64847](https://github.com/nodejs/node/issues/64847)

### 2.0.7 (2026-09-17)

### 2.0.6 (2026-03-04)

### [2.0.5](https://github.com/microlinkhq/keyv-s3/compare/v2.0.4...v2.0.5) (2025-02-20)

### 2.0.4 (2024-01-31)

### 2.0.3 (2023-10-25)

### 2.0.2 (2023-10-24)

### 2.0.1 (2023-05-13)

## [2.0.0](https://github.com/microlinkhq/keyv-s3/compare/v1.6.6...v2.0.0) (2023-04-22)

### 1.6.6 (2023-02-24)

### [1.6.5](https://github.com/microlinkhq/keyv-s3/compare/v1.6.2...v1.6.5) (2022-06-21)

### 1.6.2 (2022-06-14)

### 1.6.1 (2022-05-17)

## [1.6.0](https://github.com/microlinkhq/keyv-s3/compare/v1.5.9...v1.6.0) (2022-04-20)


### Features

* add support for Backblaze B2 ([83585dc](https://github.com/microlinkhq/keyv-s3/commit/83585dcd3570ff3e2460eca0619d52031b58a7d3))

### 1.5.9 (2022-04-11)

### 1.5.8 (2022-04-01)

### 1.5.7 (2022-03-02)

### 1.5.6 (2022-02-25)

### 1.5.5 (2022-02-24)

### 1.5.4 (2021-12-27)


### Bug Fixes

* setup retry & timeout properly ([f7910b8](https://github.com/microlinkhq/keyv-s3/commit/f7910b835edd34700e81dda1ce7b34401be2c3c2))

### 1.5.3 (2021-12-07)


### Bug Fixes

* add missing dependency ([0599881](https://github.com/microlinkhq/keyv-s3/commit/05998818e758cd49eed62087a66265b0107e409f))

### [1.5.2](https://github.com/microlinkhq/keyv-s3/compare/v1.5.1...v1.5.2) (2021-09-18)


### Bug Fixes

* ensure unprefix key ([561c1a0](https://github.com/microlinkhq/keyv-s3/commit/561c1a0f5863f196507473812a2f372ad9999d3f))

### 1.5.1 (2021-09-15)


### Bug Fixes

* get under no expiration ([48e6bd5](https://github.com/microlinkhq/keyv-s3/commit/48e6bd54d59aac0135f73ad00670fde7569e3c45))

## 1.5.0 (2021-09-14)


### Features

* ttl is optional ([54d18bc](https://github.com/microlinkhq/keyv-s3/commit/54d18bc62b564ff0bf22def0e924f65ed4c1834a))

### 1.4.8 (2021-09-14)

### 1.4.7 (2021-09-13)


### Bug Fixes

* remove _getKeyPrefix method ([984f7f2](https://github.com/microlinkhq/keyv-s3/commit/984f7f241ef672bf853975a5daa4967b8563be48))

### 1.4.6 (2021-09-12)

### 1.4.5 (2021-09-12)

### 1.4.4 (2021-08-24)

### 1.4.3 (2021-08-24)

### 1.4.2 (2021-07-27)

### 1.4.1 (2021-07-19)

## 1.4.0 (2021-07-19)


### Features

* add clear noop method ([05bdfae](https://github.com/microlinkhq/keyv-s3/commit/05bdfae253960fdabd3b0466096fb248b1fb8962))

### 1.3.3 (2021-07-14)

### 1.3.2 (2021-07-14)

### 1.3.1 (2021-07-14)

## [1.3.0](https://github.com/microlinkhq/keyv-s3/compare/v1.2.2...v1.3.0) (2021-03-02)


### Features

* remove date-fns dependency ([b729a24](https://github.com/microlinkhq/keyv-s3/commit/b729a24063b0f6ef87509fa0dd7fa93612ba45f0))

### [1.2.2](https://github.com/microlinkhq/keyv-s3/compare/v1.2.1...v1.2.2) (2021-02-08)

### [1.2.1](https://github.com/microlinkhq/keyv-s3/compare/v1.2.0...v1.2.1) (2021-01-22)


### Bug Fixes

* dev dependency ([fe22ccc](https://github.com/microlinkhq/keyv-s3/commit/fe22cccdf45364fe9a5beddc5799132ad3f1e9ae))

## [1.2.0](https://github.com/microlinkhq/keyv-s3/compare/v1.1.2...v1.2.0) (2021-01-22)


### Features

* use aws-sdk/client-s3 package ([9bb21e1](https://github.com/microlinkhq/keyv-s3/commit/9bb21e1f9c833adf68dee6ad37369ba847869f3c))

### [1.1.2](https://github.com/microlinkhq/keyv-s3/compare/v1.1.1...v1.1.2) (2021-01-02)


### Bug Fixes

* handle 530 status code ([00b1dd8](https://github.com/microlinkhq/keyv-s3/commit/00b1dd8f3c3e87ef719d772d3cca7d22e711a0e1))

### [1.1.1](https://github.com/microlinkhq/keyv-s3/compare/v1.1.0...v1.1.1) (2021-01-01)

## [1.1.0](https://github.com/microlinkhq/keyv-s3/compare/v1.0.10...v1.1.0) (2020-12-25)

### [1.0.10](https://github.com/microlinkhq/keyv-s3/compare/v1.0.9...v1.0.10) (2020-08-30)

### [1.0.9](https://github.com/microlinkhq/keyv-s3/compare/v1.0.8...v1.0.9) (2020-08-27)


### Bug Fixes

* ensure response exists ([1d90bf7](https://github.com/microlinkhq/keyv-s3/commit/1d90bf76a09c9c4617f2878ad843ba70d600605d))

### [1.0.8](https://github.com/microlinkhq/keyv-s3/compare/v1.0.7...v1.0.8) (2020-08-15)

### [1.0.7](https://github.com/kikobeats/keyv-s3/compare/v1.0.6...v1.0.7) (2020-08-15)

### [1.0.6](https://github.com/kikobeats/keyv-s3/compare/v1.0.5...v1.0.6) (2020-08-15)


### Bug Fixes

* class name to S3 ([203f4ff](https://github.com/kikobeats/keyv-s3/commit/203f4ffd13d39b38d788818d35811cfc9aebde5a))

### [1.0.5](https://github.com/kikobeats/keyv-s3/compare/v1.0.4...v1.0.5) (2020-08-14)

### [1.0.4](https://github.com/kikobeats/keyv-s3/compare/v1.0.3...v1.0.4) (2020-08-14)


### Bug Fixes

* url ([129fc5d](https://github.com/kikobeats/keyv-s3/commit/129fc5dd7c286fa4e4b851257099c8d662e69ae4))

### [1.0.3](https://github.com/microlinkhq/keyv-s3/compare/v1.0.2...v1.0.3) (2020-08-14)

### [1.0.2](https://github.com/microlinkhq/keyv-s3/compare/v1.0.1...v1.0.2) (2020-08-14)

### [1.0.1](https://github.com/microlinkhq/keyv-s3/compare/v1.0.0...v1.0.1) (2020-08-14)


### Bug Fixes

* test ignore ([c985c82](https://github.com/microlinkhq/keyv-s3/commit/c985c829e253eaad1576339d350e917f0a09bc60))

## 1.0.0 (2020-08-14)

## 1.0.0 (2020-08-14)
