---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eceba1e0c777feb9e2120304c107af07ea39327f18fc019b4509fcd48c5dc4f4
title: getContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-delivery-get-content.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-delivery-get-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e118e6f5ebc6416f2f0cf67537b9fcca5bb56e5642c035eab8c582e70f470be
products:
  - Salesforce Platform
---
# `getContent`

Retrieves published content from an enhanced CMS workspace or non-enhanced CMS workspace for an enhanced LWR site in Experience Cloud. This wire adapter can also retrieve published content from a non-enhanced CMS workspace for a non-enhanced LWR site.

**note:** To get Salesforce CMS content from an enhanced or non-enhanced CMS workspace for an Aura site, use the `lightning/cmsDeliveryApi` module’s [`listContent`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-list-content.md) wire adapter instead.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getContent } from "experience/cmsDeliveryApi";
import siteId from "@salesforce/site/Id";

export default class GetContentCmsDeliveryApiV2 extends LightningElement {
  @api contentKey;

  data;

  @wire(getContent, { channelOrSiteId: siteId, contentKeyOrId: "$contentKey" })
  onGetContent(result) {
    if (result.data) {
      this.data = result.data;
    }
  }
}
```

## User Interface API Resource

With `channelId` parameter:

```html
GET /connect/cms/delivery/channels/${channelId}/contents/${contentKeyOrId}
```

With `siteId` parameter:

```html
GET /connect/sites/${siteId}/cms/delivery/contents/${contentKeyOrId}
```

`getContent` uses this [CMS Delivery Content Resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_delivery_content.htm).

## Parameters

| Parameter Name    | Type   | Description                                                                                       | Required?                                  |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `channelOrSiteId` | String | The ID for the enhanced LWR site on which you want to use CMS content.                            | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `contentKeyOrId`  | String | The content key or content ID for the CMS content that you want to use on your enhanced LWR site. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Managed Content Delivery Document](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_managed_content_delivery_document.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
