---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51c0ddef5033792f853693b16f2204b5aa5fb014cb673b1a875939f2f3265c55
title: Page Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/pageChange/wave-page-change.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-page-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7daa2fb22517a60ce1d48bc0d0c64642a3acf070278dafb5a42b197f35de297a
products:
  - Salesforce Platform
---
# Page Change

**`wave:pageChange`**

Updates the Analytics dashboard with the specified `pageid`.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:pageChange` event updates the Analytics dashboard with the specified `pageid`.

For more information, see the [Analytics Web SDK Dev Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_web.htm).



**Specifications**

## Attributes

| Name      | Description                                                       | Type   | Default | Required                                     |
| --------- | ----------------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `devName` | The fully qualified dev name for the Analytics dashboard.         | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `pageid`  | The dashboard page that should be displayed if value is supplied. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


