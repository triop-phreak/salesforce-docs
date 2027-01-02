---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b57da6fc490946de9626c21862c957545e46d8f4e7398e7731d10471fb4eddd
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/update/wave-update.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 716e0b3f122be502ee092116c759e4d9a9efc02d7084b01f529076f65c267d84
products:
  - Salesforce Platform
---
# Update

**`wave:update`**

Updates the Analytics asset with the specified filter or selection.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:update` event dynamically set filters in an Analytics dashboard embedded in a Lightning page.

For more information, see the [Analytics Web SDK Dev Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_web.htm).



**Specifications**

## Attributes

| Name      | Description                                                                        | Type   | Default | Required                                     |
| --------- | ---------------------------------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `devName` | The fully qualified dev name for the Analytics Asset.                              | string |         |                                              |
| `id`      | The identifier for the Analytics asset, in the form of a standard 18-character ID. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `type`    | The type of the Analytics asset. Currently, only dashboard is supported.           | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `value`   | The JSON representing the filter or selection to be applied to the asset.          | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


