---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c26e3e1ef544a5ae4911889985d9217c4ced9ea9be5a6da3e43974242b08d98c
title: CategoricalDomain | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/CategoricalDomain.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CategoricalDomain.html
source_site: help.tableau.com
content_type: documentation
content_hash: 18c7ed75c30f00cb5d6af1b16093d11673028b341007fc4b287a9a0a1d831070
description: Documentation for Tableau Embedding API
---
- CategoricalDomain

# Interface CategoricalDomain

The domain of a categorical filter

interface CategoricalDomain {  
    [type](#type): [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html);  
    [values](#values): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)\[\];  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:250

##### Index

### Properties

[type](#type) [values](#values)

## Properties

### `Readonly`type[](#type)

type: [FilterDomainType](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/FilterDomainType.html)

#### Returns[](#returns)

the domain type (relevant, all)

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:254

### `Readonly`values[](#values)

values: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)\[\]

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