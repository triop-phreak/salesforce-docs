---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 064542e83049e20560e2577d4951595f61b53b7b57c5691720d6815e2369c5bc
title: CategoricalDomain | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/CategoricalDomain.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CategoricalDomain.html
source_site: help.tableau.com
content_type: documentation
content_hash: e866e7c40f3d60590c82f4c38c1fa23a15c11a47287eb38c135dfee7f8b0b2d8
description: Documentation for Tableau Embedding API
---
- CategoricalDomain

# Interface CategoricalDomain

The domain of a categorical filter

interface CategoricalDomain {  
    [type](#type): [FilterDomainType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterDomainType.html);  
    [values](#values): [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html)\[\];  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:250

##### Index

### Properties

[type](#type) [values](#values)

## Properties

### `Readonly`type[](#type)

type: [FilterDomainType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterDomainType.html)

#### Returns[](#returns)

the domain type (relevant, all)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:254

### `Readonly`values[](#values)

values: [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html)\[\]

#### Returns[](#returns-1)

the list of values in the domain of the filter

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:258

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[type](#type)[values](#values)