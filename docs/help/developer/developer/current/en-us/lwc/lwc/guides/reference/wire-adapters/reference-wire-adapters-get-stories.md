---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b13f6e1068a01e4f72cc61162f5f550f6b752fe38141e5e4b9adc1127e21928
title: getStories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-stories.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-stories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb8b716289e374faea98d8b85555377ba4d471bce5a6a2bf2335da2994aa6b13
products:
  - Salesforce Platform
---
# `getStories`

Retrieves a collection of Einstein Discovery stories.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getStories } from "lightning/analyticsSmartDataDiscoveryApi";

export default class GetStories extends LightningElement {
  @wire(getStories, {
    sourceType: ["AnalyticsDataset"],
  })
  onGetStories({ data, error }) {
    if (error) {
      console.log("getStories ERROR:", error);
    } else if (data) {
      console.log("getStories RESPONSE:", data.stories);
    }
  }
}
```

## Einstein Discovery API Resource

```html
GET /smartdatadiscovery/stories
```

`getStories` uses this [Einstein Discovery API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest_sdd.meta/bi_dev_guide_rest_sdd/bi_sdd_resources_stories.htm).

## Parameters

These parameters are optional.

| Parameter Name | Type     | Description                                                                                                                                                                                                                                                                                                             |
| -------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `folderId`     | String   | Filters the collection to only contain stories for the specified CRM Analytics folder. The ID can be the requesting user's ID for stories in the user's private folder.                                                                                                                                                 |
| `inputId`      | String   | Filters the collection to only contain stories for the specified story input ID.                                                                                                                                                                                                                                        |
| `page`         | String   | Generated token that indicates the view of stories to be returned.                                                                                                                                                                                                                                                      |
| `pageSize`     | Number   | Number of items to be returned in a single page. Minimum is 1, maximum is 200, and the default is 25.                                                                                                                                                                                                                   |
| `q`            | String   | Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URL along with any other special characters. |
| `scope`        | String   | Scope type to apply to the collection results.<ul><li>`CreatedByMe`</li><li>`SharedWithMe`</li></ul>                                                                                                                                                                                                                    |
| `sourceType`   | String   | Single source type to apply to the collection results. <ul><li>`AnalyticsDataset`</li><li>`LiveDataset`</li><li>`Report`</li></ul>                                                                                                                                                                                      |
| `sourceTypes`  | String[] | List of source type to apply to the collection results. <ul><li>`AnalyticsDataset`</li><li>`LiveDataset`</li><li>`Report`</li></ul>                                                                                                                                                                                     |

## Returns

- `data`—[Story Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest_sdd.meta/bi_dev_guide_rest_sdd/bi_sdd_responses_story_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
