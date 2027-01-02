---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42f707a035d7b177c1147aad321949047639aadfa534335b89e8c6306dc381b9
title: "Interface: Exportable"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/interfaces/Exportable.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Exportable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7540696ea9d7d8ae2f1e409fd044722c62a6d5705bc297234172738731896137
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

The name of the file to export, excluding the file extension. If not provided, the componentName is used.

• **filetype?**: `ExportFileType`

The format of export. If not provided, defaults to PNG. Supported types: PNG.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the export operation is complete.

#### Async

#### Throws

Throws an error if the export operation isn't supported.
