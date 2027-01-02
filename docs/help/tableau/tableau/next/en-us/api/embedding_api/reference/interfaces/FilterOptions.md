---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5dffe61c6952b0b63463c8ae97e8d30dfae4427994fdbdabc3bb68163b737eb
title: FilterOptions | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/FilterOptions.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/FilterOptions.html
source_site: help.tableau.com
content_type: documentation
content_hash: 80469e9bb7b6992253103a52ae99daf7c68e0a63274fe67eb1caee183d4d9362
description: Documentation for Tableau Embedding API
---
- FilterOptions

# Interface FilterOptions

Passed into the applyFilter methods to control advanced filtering options.

interface FilterOptions {  
    [isExcludeMode](#isexcludemode): boolean;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:185

##### Index

### Properties

[isExcludeMode](#isexcludemode)

## Properties

### `Readonly`isExcludeMode[](#isexcludemode)

isExcludeMode: boolean

Determines whether the filter will apply in exclude mode or include mode. The default is include, which means that you use the fields as part of a filter. Exclude mode means that you include everything else except the specified fields.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:191

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[isExcludeMode](#isexcludemode)