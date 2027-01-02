---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf289562ab840f69d72ae24f870ce65839149c483aba382f172c762884250f46
title: LoadCsvDataOptions | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/interfaces/handlers.LoadCsvDataOptions.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: d97982827cf5abdd18916679ddde607bade44c339b85dedd39a9587900c5897d
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [handlers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/handlers.html)
- [LoadCsvDataOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html)

# Interface LoadCsvDataOptions

#### Hierarchy

- [LoadDataOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html)
    - LoadCsvDataOptions

##### Index

### Properties

[body?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html#body) [headers?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html#headers) [method?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html#method) [query?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html#query) [trimColumnHeader?](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadCsvDataOptions.html#trimColumnHeader)

## Properties

### `Optional` body[](#body)

body?: string | object

Inherited from [LoadDataOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html).[body](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html#body)

### `Optional` headers[](#headers)

headers?: Record<string, string\>

Inherited from [LoadDataOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html).[headers](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html#headers)

### `Optional` method[](#method)

method?: "GET" | "POST"

Inherited from [LoadDataOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html).[method](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html#method)

### `Optional` query[](#query)

query?: Record<string, unknown\>

Query params. An object with key-value pair.

The object will be serialized as query string and appended to the url.

Inherited from [LoadDataOptions](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html).[query](https://help.tableau.com/current/api/webdataconnector/en-us/reference/interfaces/handlers.LoadDataOptions.html#query)

### `Optional` trimColumnHeader[](#trimColumnHeader)

trimColumnHeader?: boolean

If this attribute is set to true, it will remove subsequent column headers from next chunk before writing to disk

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

### On This Page

- [body](#body)
- [headers](#headers)
- [method](#method)
- [query](#query)
- [trimColumnHeader](#trimColumnHeader)

Generated using [TypeDoc](https://typedoc.org/)