---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92c6c9f5b6d39b025222db6a3814c5919bf161f24aea5d0f00866199ba4cc027
title: HierarchicalFilterDataValue | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/HierarchicalFilterDataValue.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/HierarchicalFilterDataValue.html
source_site: help.tableau.com
content_type: documentation
content_hash: 892a645ce950d36985623b647ee2ce35ef2d6bedcc49313e2a9e8fba57c76b93
description: Documentation for Tableau Embedding API
---
- HierarchicalFilterDataValue

# Interface HierarchicalFilterDataValue

A selected value in a hierarchical filter

interface HierarchicalFilterDataValue {  
    [hierarchicalPath](#hierarchicalpath): string;  
    [level](#level): number;  
    [value](#value): [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:264

##### Index

### Properties

[hierarchicalPath](#hierarchicalpath) [level](#level) [value](#value)

## Properties

### `Readonly`hierarchicalPath[](#hierarchicalpath)

hierarchicalPath: string

#### Returns[](#returns)

the path to this selected item. In the ByCategory example, the hierarchicalPath for a level 2 item could be '\[Outdoor & Sporting\].\[Bikes\].\[Kids' Bikes\]'.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:273

### level[](#level)

level: number

#### Returns[](#returns-1)

the level of this selected item. In the ByCategory example, the level could be 0-4. For '\[Outdoor & Sporting\].\[Bikes\].\[Kids' Bikes\]', the level is 2.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:278

### value[](#value)

value: [DataValue](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/DataValue.html)

#### Returns[](#returns-2)

the DataValue of the seleted item

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:268

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[hierarchicalPath](#hierarchicalpath)[level](#level)[value](#value)