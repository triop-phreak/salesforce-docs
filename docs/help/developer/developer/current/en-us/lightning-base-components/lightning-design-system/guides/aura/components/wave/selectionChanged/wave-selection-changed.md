---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e6fbb0fa8ef3e8fafab0d5d1c9a8694d0d7e13c4f26a038d833315207121e16
title: Selection Changed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/selectionChanged/wave-selection-changed.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-selection-changed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fb4528506eaf0e8a6008fa14d71da3aab2d5585150ba2e9a61bdf0db4c889c6
products:
  - Salesforce Platform
---
# Selection Changed

**`wave:selectionChanged`**

Indicates that a selection was made in your component. The event sends the payload and the ID of the dashboard that fired the event.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:selectionChanged` event react to selections in your Analytics dashboard and get the row data for the selection.

For more information, see the [Analytics Web SDK Dev Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_web.htm).



**Specifications**

## Attributes

| Name      | Description                                                                        | Type   | Default | Required |
| --------- | ---------------------------------------------------------------------------------- | ------ | ------- | -------- |
| `id`      | The identifier of the Analytics asset for which a selection change event occurred. | string |         |          |
| `noun`    | The type of the Analytics asset for which a selection change event occurred.       | string |         |          |
| `payload` | Contains the selection information from the asset that fired the event.            | string |         |          |
| `verb`    | The action that occurred on the Analytics asset.                                   | string |         |          |


