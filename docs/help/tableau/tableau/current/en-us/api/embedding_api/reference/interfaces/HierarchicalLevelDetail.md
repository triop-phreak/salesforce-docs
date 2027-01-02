---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f2b524424bb147da69d9e0f516cd2102f4c86c64ac867c7e035d04019f2a06a
title: HierarchicalLevelDetail | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/HierarchicalLevelDetail.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/HierarchicalLevelDetail.html
source_site: help.tableau.com
content_type: documentation
content_hash: 4839311773a51de73997f6fd2b82eb128b1845a036654145572ab9e8ed336ec4
description: Documentation for Tableau Embedding API
---
- HierarchicalLevelDetail

# Interface HierarchicalLevelDetail

Details about each level in a hierarchical filter

interface HierarchicalLevelDetail {  
    [levelSelectionState](#levelselectionstate): [HierarchicalLevelSelectionState](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/HierarchicalLevelSelectionState.html);  
    [name](#name): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:284

##### Index

### Properties

[levelSelectionState](#levelselectionstate) [name](#name)

## Properties

### levelSelectionState[](#levelselectionstate)

levelSelectionState: [HierarchicalLevelSelectionState](https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/HierarchicalLevelSelectionState.html)

#### Returns[](#returns)

the level selection state

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:293

### name[](#name)

name: string

#### Returns[](#returns-1)

the level name. In the ByCategory example, the name could be 'Family', 'Category', 'Subcategory', 'Brand', or 'Sku'.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/FilterInterfaces.ts:288

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[levelSelectionState](#levelselectionstate)[name](#name)