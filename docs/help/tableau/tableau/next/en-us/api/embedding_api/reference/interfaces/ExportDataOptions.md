---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 145742539d0b40535eb3189c03f0d43775c84f62135f5877e65b725e911be060
title: ExportDataOptions | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/ExportDataOptions.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/ExportDataOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: e0e4acd4deff187b88ad1c8aa8714e0e7fbf0525953e680285b8560283ce8338
description: Documentation for Tableau Embedding API
---
- ExportDataOptions

# Interface ExportDataOptions

Configuration object for exporting data.

interface ExportDataOptions {  
    [columnsToIncludeById](#columnstoincludebyid)?: string\[\];  
    [ignoreAliases](#ignorealiases)?: boolean;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:773

##### Index

### Properties

[columnsToIncludeById?](#columnstoincludebyid) [ignoreAliases?](#ignorealiases)

## Properties

### `Optional`columnsToIncludeById[](#columnstoincludebyid)

columnsToIncludeById?: string\[\]

The columns to include specified by field id, includes all by default. The order of the column ids in the array determines the column order shown in the summary data table.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:782

### `Optional`ignoreAliases[](#ignorealiases)

ignoreAliases?: boolean

Do not use aliases specified in the data source in Tableau. Default is false.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:777

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[columnsToIncludeById](#columnstoincludebyid)[ignoreAliases](#ignorealiases)