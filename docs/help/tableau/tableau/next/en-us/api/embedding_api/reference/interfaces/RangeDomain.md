---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5deff0afdf316bb3a0dc55297d2b689a9a4ca07fad14ccd65c20cf6ae3188efa
title: RangeDomain | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/RangeDomain.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/RangeDomain.html
source_site: help.tableau.com
content_type: documentation
content_hash: e1c972217d3df1492d8459f08ef1a8189c065de495c8f44dca25edfad8c5e7bf
description: Documentation for Tableau Embedding API
---
- RangeDomain

# Interface RangeDomain

The domain of range filter

interface RangeDomain {  
    [max](#max): [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [min](#min): [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [type](#type): [FilterDomainType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterDomainType.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:232

##### Index

### Properties

[max](#max) [min](#min) [type](#type)

## Properties

### `Readonly`max[](#max)

max: [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns)

Maximum value as specified in the domain.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:244

### `Readonly`min[](#min)

min: [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns-1)

Minimum value as specified in the domain.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:240

### `Readonly`type[](#type)

type: [FilterDomainType](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/enums/FilterDomainType.html)

#### Returns[](#returns-2)

the domain type (relevant, all)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:236

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[max](#max)[min](#min)[type](#type)