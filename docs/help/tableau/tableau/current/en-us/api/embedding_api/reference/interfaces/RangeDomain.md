---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b1dce18872dfd2321b9c8595da4f38bfb1242b43bd0d974c56d35f950cd4277
title: RangeDomain | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/RangeDomain.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/RangeDomain.html
source_site: help.tableau.com
content_type: documentation
content_hash: fe8f579de27f85814a659f3ba6551ee393bc06471de27e5879aeeaeffa2c09a7
description: Documentation for Tableau Embedding API
---
- RangeDomain

# Interface RangeDomain

The domain of range filter

interface RangeDomain {  
    [max](#max): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [min](#min): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
    [type](#type): [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:232

##### Index

### Properties

[max](#max) [min](#min) [type](#type)

## Properties

### `Readonly`max[](#max)

max: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns)

Maximum value as specified in the domain.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:244

### `Readonly`min[](#min)

min: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns-1)

Minimum value as specified in the domain.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:240

### `Readonly`type[](#type)

type: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)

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