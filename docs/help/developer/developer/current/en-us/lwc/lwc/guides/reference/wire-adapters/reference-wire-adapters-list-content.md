---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcef0f7008aa5e43f0e7085b72bfbe52895ce4810921b5de27fcfad2a0933ab7
title: listContent (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-list-content.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-list-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5611b6e08428c51b70661612c223948ef11693e4cc0cf7814a72409acf7cfb6a
products:
  - Salesforce Platform
---
# `listContent` (Beta)

Retrieves published content from an enhanced or non-enhanced CMS workspace to use in a custom Lightning web component in an Aura site in Experience Cloud.

**note:** To get Salesforce CMS content from a CMS workspace for an enhanced or non-enhanced LWR site, use the `experience/cmsDeliveryApi` module’s [`getContent`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-delivery-get-content.md) wire adapter instead.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import Id from "@salesforce/community/Id";
import { listContent } from "lightning/cmsDeliveryApi";

export default class ListContentDemo extends LightningElement {
  @wire(listContent, { communityId: Id })
  cmsRecords;
}
```

## User Interface API Resource

```html
GET /connect/communities/${communityId}/managed-content/delivery
```

See [Managed Content Delivery, Experience Cloud Site](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_delivery.htm).

## Parameters

- `communityId`—(Required) The ID for the site where you want to use CMS content.
- `contentKeys`—List of up to 50 content keys for the CMS content. A content key is a universally unique identifier (UUID) that’s 28 characters long, such as MCA4CCV5QS2BAB5H7YRCRPTCWGZQ.
- `language`—Language for the managed content, for example, en_US corresponds to English (US). If the requested translation isn’t available, the language defaults to the context user’s language. If the context user’s language isn’t available, the language defaults to the content type’s original language.
- `managedContentType`—The developer name of the managed content type whose content you want to query.
- `page`—Number of the page you are requesting. Starts at 0. If you don’t specify a value or if you specify 0, the first page is returned.
- `pageSize`—Specifies the number of items per page. Valid values are from 1 through 250. For performance reasons, we recommend 25 or fewer items per page. If you don’t specify a value, the default size is 25.
- `showAbsoluteUrl`—Specifies whether to show absolute URLs in the response body (true) or not (false). If you don’t specify a value, the default is false.
- `topics`—Comma-separated list of up to 15 content topic names.

## Returns

- `data`—[Managed Content Version Collection](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_managed_content_version_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

**See Also**

- [_Salesforce Help_: Salesforce CMS Content Key](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_key.htm)
- [_Salesforce Help_: Types of CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_customcontenttypes.htm)
