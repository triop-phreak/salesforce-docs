---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f81c523d47e5b067082370df346018e08f6347aad1aa0c0df44e9348123c2f9f
title: HierarchicalFilterDataValue | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/HierarchicalFilterDataValue.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/HierarchicalFilterDataValue.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5ea0741edbd4add7355a2ed7cec170101eaec63a734ecb60b3752eacd8c569c3
description: Documentation for Tableau Embedding API
---
- HierarchicalFilterDataValue

# Interface HierarchicalFilterDataValue

A selected value in a hierarchical filter

interface HierarchicalFilterDataValue {  
    [hierarchicalPath](#hierarchicalpath): string;  
    [level](#level): number;  
    [value](#value): [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html);  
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

value: [DataValue](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/DataValue.html)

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