---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ea58e7471ba435c9c086e53ee9cd2f9a3a18275c27393c8896cb4c309ce28ee
title: ConnectorRequestOptions | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/interfaces/app.ConnectorRequestOptions.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: a00010bd36296f9effe1359884afb4635457d7978986218fd5df806017062a59
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/app.html)
- [ConnectorRequestOptions](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html)

# Interface ConnectorRequestOptions

#### Hierarchy

- ConnectorRequestOptions

##### Index

### Properties

[bypassCorsPolicy?](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html#bypassCorsPolicy) [headers?](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/interfaces/app.ConnectorRequestOptions.html#headers)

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