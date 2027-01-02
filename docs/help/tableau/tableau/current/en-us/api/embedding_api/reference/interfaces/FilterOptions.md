---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33ff0a3178146e6f1657008256604a715425d1ce1be92908acf5b1aa7c9ab22c
title: FilterOptions | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/FilterOptions.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/FilterOptions.html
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