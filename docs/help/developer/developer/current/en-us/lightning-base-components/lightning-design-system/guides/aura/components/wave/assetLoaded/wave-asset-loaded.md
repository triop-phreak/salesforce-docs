---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49c7ba4ce1a016414f4b3983e4eb328ee8112285de835f16a8d37f04b0501d5d
title: Asset Loaded
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/assetLoaded/wave-asset-loaded.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-asset-loaded.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a90950a598da7a5caeccbc1687f1f17f3239d601231bfee590567a01fb7576c4
products:
  - Salesforce Platform
---
# Asset Loaded

**`wave:assetLoaded`**

Indicates that an Analytics asset has finished loading.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:assetLoaded` event is sent when an Analytics asset has finished loading.

For more information, see the [Analytics Web SDK Dev Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_web.htm).



**Specifications**

## Attributes

| Name   | Description                                         | Type   | Default | Required                                     |
| ------ | --------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `id`   | The identifier of the Analytics asset which loaded. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `type` | The type of the Analytics asset which loaded.       | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


