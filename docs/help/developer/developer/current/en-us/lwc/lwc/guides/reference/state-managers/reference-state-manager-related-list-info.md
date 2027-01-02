---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a34af4c414fcba1eb8f95843546c5c160d67f2fcf01be7bb845f337142a9e0cb
title: lightning/stateManagerRelatedListInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-manager-related-list-info.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-related-list-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56af8b1a6772eb6990d33d408d7cf4e24b35240f0a40ed765875ce1289a3f1bb
products:
  - Salesforce Platform
---
# `lightning/stateManagerRelatedListInfo`

This state manager gets the metadata for a `RelatedList`.

## Syntax

Related list details depend on the parent object developer (API) name, related list ID, and optionally the record type.

```javascript
import { LightningElement } from 'lwc';
import smRelatedListInfo from "lightning/stateManagerRelatedListInfo";

export default class Example extends LightningElement {

  const myRelatedListInfo = smRelatedListInfo({
    parentObjectApiName: string,
    relatedListId: string,
    recordTypeId?: string // optional
  });
}
```

### Configuration Functions

- `setConfig()`
  - : Provide the entire configuration as an object. This function is equivalent to the factory function when you create the state manager.
- `setParentObjectApiName()`
  - : Set the parent object API (developer) name.
- `setRelatedListId()`
  - : Set the API name of a related list object, such as Contacts, Opportunities, or Cases.
- `setRecordTypeId()`
  - : Set the ID of the parent record type. If not provided, the default record type is used.

### State Manager Properties

- `status`
  - : The current status of the state manager. See [`status`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.
- `data`
  - : When `status` is "loaded", a [`Related List Info`](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_related_list_metadata.htm).
- `error`
  - : When `status` is "error", this property contains details. See [`error`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#standard-properties) for details.

**See Also**

- [getRelatedListInfo](https://developer.salesforce.com/docs/platform/lwc/wire-adapters/reference-wire-adapters-get-related-list-info.md) wire adapter
- _User Interface API Developer Guide:_ [Get Related List Metadata](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_resources_related_list_info_md.htm)
