---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f87892849d7e1682c73c48edbbe64d9c6880a6ad1c2f856033f2e22ad8cba408
title: "Interface: Exportable"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/interfaces/Exportable.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Exportable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 582e98a9822d9a72b78e6f1089e981a162d138c1ae6ee43bf52101e3bdfca7b3
products:
  - Tableau Next
---
# Interface: Exportable

An interface for web components that support export operations.
Components implementing this interface can be exported in various formats.

## Methods

### export()

> **export**(`filename`?, `filetype`?): `Promise`\<`void`\>

Triggers an event requesting an export of the component in the required format.

#### Parameters

• **filename?**: `string`

The name of the file to export, excluding the file extension. If not provided, the `componentName` is used.

• **filetype?**: `ExportFileType`

The format of export. If not provided, defaults to `PNG`. Supported types: `PNG`.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the export operation is complete.

#### Async

#### Throws

Throws an error if the export operation isn't supported.
