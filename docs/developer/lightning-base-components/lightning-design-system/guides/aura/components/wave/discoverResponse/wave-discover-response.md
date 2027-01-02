---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6787593f5b909810143570bc1296eaddb7297da0a38db05baf047de662cecedf
title: Discover Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/discoverResponse/wave-discover-response.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-discover-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1303f53401c37f73c1331942628ddc55735cb3b790d4cf9cb30f421d2961d338
products:
  - Salesforce Platform
---
# Discover Response

**`wave:discoverResponse`**

Response event to a [`wave:discover`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-discover.html) event.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:discoverResponse` event provides the response following a request for Analytics dashboards to identify their assets.

The `wave:discover` and `wave:discoverResponse` events are particularly useful for discovering when a dashboard is being added dynamically to the page, or whether the page has multiple dashboards.

For more information, see the [Analytics Web SDK Dev Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_web.htm).



**Specifications**

## Attributes

| Name       | Description                                                                        | Type    | Default | Required                                     |
| ---------- | ---------------------------------------------------------------------------------- | ------- | ------- | -------------------------------------------- |
| `UID`      | Optional identifier that will be included in the request data.                     | string  |         |                                              |
| `id`       | The identifier for the Analytics asset, in the form of a standard 18-character ID. | string  |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `isLoaded` | A flag to determine whether the asset is loaded or still loading.                  | boolean |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `title`    | The title of the asset.                                                            | string  |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `type`     | The type of the Analytics asset. Currently, only dashboard is supported.           | string  |         | ![Yes](https://developer.salesforce.com/media/check.png) |


