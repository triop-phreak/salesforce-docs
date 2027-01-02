---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 962830c495330c28f9f89c082fb2b10335201a84a3b7a29715a8072a449f89e6
title: CustomViewEvent | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/CustomViewEvent.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CustomViewEvent.html
source_site: help.tableau.com
content_type: documentation
content_hash: 867470c97c639210319bd309029987dff4c261020e0e7ff9f7c3e7f164caa7b2
description: Documentation for Tableau Embedding API
---
- CustomViewEvent

# Interface CustomViewEvent

An event which is raised when there are changes to a custom view.

interface CustomViewEvent {  
    [customView](#customview): [CustomView](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CustomView.html);  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/EventInterfaces.ts:176

##### Index

### Properties

[customView](#customview)

## Properties

### `Readonly`customView[](#customview)

customView: [CustomView](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CustomView.html)

#### Returns[](#returns)

The [CustomView](https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/CustomView.html) object associated with the event.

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