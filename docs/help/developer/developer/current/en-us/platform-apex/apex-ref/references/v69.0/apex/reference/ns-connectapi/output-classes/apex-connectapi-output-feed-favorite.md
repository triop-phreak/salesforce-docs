---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbd8f510eb5aa7013c7e50795a3ece9f58365f4bd43a5a5f45600fe810fd1223
title: ConnectApi.FeedFavorite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-favorite.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-favorite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3e0a7aaff02a3f252affed6706df75011b7f919aaec0875d67f040ff80c9e1d
products:
  - Salesforce Platform
---

# ConnectApi.FeedFavorite

Feed favorite.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`community`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Information about the Experience Cloud site that contains the favorite.|28.0|
|`createdBy`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Favorite’s creator.|28.0|
|`feedUrl`|String|Connect REST API URL identifying the feed item for this favorite.|28.0|
|`id`|String|Favorite’s 18–character ID.|28.0|
|`lastViewDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z.|28.0|
|`name`|String|Favorite’s name.|28.0|
|`searchText`|String|If the favorite is from a search, contains the search text, otherwise, an empty string.|28.0|
|`target`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|A reference to the topic if applicable, `null` otherwise.|28.0|
|`type`|`ConnectApi.​FeedFavorite​Type` Enum|An empty string or one of the following values:<ul><li>`ListView`</li><li>`Search`</li><li>`Topic`</li></ul>|28.0|
|`url`|String|Connect REST API URL to this favorite.|28.0|
|`user`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Information about the user who saved this favorite.|28.0|

**See Also**  


-   [ConnectApi.FeedDirectory](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-directory.md)
-   [ConnectApi.FeedFavorites](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-favorites.md)

