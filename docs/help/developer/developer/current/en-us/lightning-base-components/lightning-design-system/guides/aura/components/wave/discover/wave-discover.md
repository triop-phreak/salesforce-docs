---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57ffbd60c0a485bcc139255b795955dd011ade5a342a0d7d8fe8d42f860ea0de
title: Discover
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/wave/discover/wave-discover.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-discover.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8ec9387dff103dc2469534e1ba09e095772da9b969702ed5e8095902c1ac6d9
products:
  - Salesforce Platform
---
# Discover

**`wave:discover`**

Analytics event that a [`wave:waveDashboard`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-wave-dashboard.html) listens and responds to with a [`wave:discoverResponse`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/wave-discover-response.html) event.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


The `wave:discover` event sends a global request to listening Analytics dashboard assets to respond with their identifying information (via the `wave:discoverResponse` event). You can include your own parameter in the response.

The `wave:discover` and `wave:discoverResponse` events are particularly useful for discovering when a dashboard is being added dynamically to the page, or whether the page has multiple dashboards.

For more information, see the [Analytics Web SDK Dev Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_sdk.meta/bi_dev_guide_sdk/bi_sdk_web.htm).



**Specifications**

## Attributes

| Name  | Description                                                     | Type   | Default | Required                                     |
| ----- | --------------------------------------------------------------- | ------ | ------- | -------------------------------------------- |
| `UID` | Optional identifier that will be included in the response data. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


