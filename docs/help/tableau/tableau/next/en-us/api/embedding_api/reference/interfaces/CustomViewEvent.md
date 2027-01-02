---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d5de497c6463feb49383a7f0005771f4c578e182c17f95806a3ae5a3fd30b4a
title: CustomViewEvent | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/CustomViewEvent.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CustomViewEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 56b8c954cb7bd70821ae01bf727cbe2521ccb70a905aa12ea93cc19e4e097165
description: Documentation for Tableau Embedding API
---
- CustomViewEvent

# Interface CustomViewEvent

An event which is raised when there are changes to a custom view.

interface CustomViewEvent {  
    [customView](#customview): [CustomView](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CustomView.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:176

##### Index

### Properties

[customView](#customview)

## Properties

### `Readonly`customView[](#customview)

customView: [CustomView](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CustomView.html)

#### Returns[](#returns)

The [CustomView](https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/CustomView.html) object associated with the event.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:180

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[customView](#customview)