---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b5e916c550108aecc01b55cfa7fa2d3db0b88e16fbdf72fea8b19d9738aa1b2
title: RangeValue | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/RangeValue.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/RangeValue.html
source_site: help.tableau.com
content_type: documentation
content_hash: d320947fa6e17b9ffa46daa57534b00ee99f92977deb299707ceb91306be1aa9
description: Documentation for Tableau Embedding API
---
- RangeValue

# Interface RangeValue

RangeValue interface to provide selection value for range based selections. The associated field should be a quantitative field. For Date Values, UTC Date objects are expected. (i.e., `var min = new Date(Date.UTC(1999, 0, 1))`). While date string inputs work, UTC date inputs are officially supported going forward for RangeValue.

interface RangeValue {  
    [max](#max): number | Date;  
    [min](#min): number | Date;  
    [nullOption](#nulloption)?: [FilterNullOption](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterNullOption.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:74

##### Index

### Properties

[max](#max) [min](#min) [nullOption?](#nulloption)

## Properties

### `Readonly`max[](#max)

max: number | Date

max range value for the range based selection

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:82

### `Readonly`min[](#min)

min: number | Date

min range value for the range based selection

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:78

### `Optional` `Readonly`nullOption[](#nulloption)

nullOption?: [FilterNullOption](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterNullOption.html)

Including nulloptions parameter.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/SelectionInterfaces.ts:86

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[max](#max)[min](#min)[nullOption](#nulloption)