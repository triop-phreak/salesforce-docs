---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7165a78e75c9c16465787f02348ee619141b9cd657d0713bb3422373af26b419
title: ConnectorRequestOptions | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/interfaces/app.ConnectorRequestOptions.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: 739d2a6583044e675057e06f56109595a6a896a9617977483a9937e6d028bd7f
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [ConnectorRequestOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html)

# Interface ConnectorRequestOptions

#### Hierarchy

- ConnectorRequestOptions

##### Index

### Properties

[bypassCorsPolicy?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html#bypassCorsPolicy) [headers?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html#headers)

## Properties

### `Optional` bypassCorsPolicy[](#bypassCorsPolicy)

bypassCorsPolicy?: boolean

Set to `true` if the requested server doesn't allow CORS requests from browser. In this case, the request will go through EPS server which acts as a proxy between user's client and the requested URL.

### `Optional` headers[](#headers)

headers?: Record<string, string\>

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [bypassCorsPolicy](#bypassCorsPolicy)
- [headers](#headers)

Generated using [TypeDoc](https://typedoc.org/)