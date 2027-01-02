---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f05611a4254b8961a8b9ee803e13a7b33d15cbbd7b003c582dda941717c78028
title: lightning/stateManagerRelatedListsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-related-lists-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-related-lists-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27bb7888edc6ef53148e05cf14fcc0d9c34ec13650113b392b853ca39b6677c7
products:
  - Salesforce Platform
---
# `lightning/stateManagerRelatedListsInfo`

This state manager gets the metadata for `RelatedLists` in an object’s default layout.

## Syntax

RelatedLists details depend on a parent object developer (API) name, and optionally a record type ID.

```javascript
import { LightningElement } from 'lwc';
import smRelatedListsInfo from "lightning/stateManagerRelatedListsInfo";

export default class Example extends LightningElement {

  const myRelatedListsInfo = smRelatedListsInfo({
    parentObjectApiName: string,
    recordTypeId?: string
  });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setParentObjectApiName()`
  - : Set the API name of a parent object that you want to get related lists for, like an Account.
- `setRecordTypeId()`
  - : Set the ID of the parent record type.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`
  - : When `status` is "loaded", a [`Related List Summary Collection`](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_summary_collection.htm).
- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

**See Also**

- [getRelatedListsInfo](https://developer.salesforce.com/docs/platform/lwc/wire-adapters/reference-wire-adapters-get-related-lists-info.md) wire adapter
- _User Interface API Developer Guide:_ [Get Related Lists for an Object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_object.htm)
