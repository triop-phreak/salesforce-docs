---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acac96439b739aa094429e24de6d2e7248469ecfda7821499498ba2d06e088ee
title: getContents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-delivery-get-contents.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-delivery-get-contents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a378dfc1778cb2335c96a24dbe3f1b18faee9b256d1cc037afd6cdd619cea459
products:
  - Salesforce Platform
---
# `getContents`

Retrieves a list of published content from an enhanced CMS workspace or non-enhanced CMS workspace for an enhanced LWR site in Experience Cloud. This wire adapter can also retrieve published content from a non-enhanced CMS workspace for a non-enhanced LWR site.

**note:** To get Salesforce CMS content from an enhanced or non-enhanced CMS workspace for an Aura site, use the `lightning/cmsDeliveryApi` module’s [`listContent`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-list-content.md) wire adapter instead.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getContents } from "experience/cmsDeliveryApi";
import siteId from "@salesforce/site/Id";

export default class GetContentsCmsDeliveryApiV2 extends LightningElement {
  @api contentKeys;

  data;

  @wire(getContents, { channelOrSiteId: siteId, contentKeys: "$contentKeys" })
  onGetContents(result) {
    if (result.data) {
      this.data = result.data;
    }
  }
}
```

## User Interface API Resource

With `channelId` parameter:

```html
GET /connect/cms/delivery/channels/${channelId}/contents
```

With `siteId` parameter:

```html
GET /connect/sites/${siteId}/cms/delivery/contents
```

`getContent` uses this [CMS Delivery Contents Resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_delivery_contents.htm).

## Parameters

| Parameter Name       | Type     | Description                                                                                                                                                    | Required?                                  |
| -------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `channelOrSiteId`    | String   | The ID for the enhanced LWR site on which you want to use CMS content.                                                                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `contentKeys`        | String[] | The content keys for the CMS content that you want to use on your enhanced LWR site.                                                                           |                                            |
| `managedContentIds`  | String[] | The managed content IDs for the CMS content that you want to use on your enhanced LWR site.                                                                    |                                            |
| `contentTypeFQN`     | String   | Fully qualified name of the managed content type.                                                                                                              |                                            |
| `referenceDepth`     | Integer  | An integer 0–3 specifying the depth of references.                                                                                                             |                                            |
| `page`               | Integer  | Number of the page you want returned. Starts at 0. If you don’t specify a value or if you specify 0, the first page is returned.                               |                                            |
| `pageSize`           | Integer  | Specifies the number of items per page. Valid values are from 1 through 250. If unspecified, the default size is 25.                                           |                                            |
| `includeContentBody` | Boolean  | Specifies whether to return the content body (`true`) or summaries of references (`false`) in the response body. If unspecified, the default value is `false`. |                                            |

## Returns

- `data`—[Managed Content Delivery Document Collection](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_managed_content_delivery_document_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
