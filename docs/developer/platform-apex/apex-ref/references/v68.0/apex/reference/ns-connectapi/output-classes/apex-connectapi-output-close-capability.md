---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ce4e6cfa0ef312ca65cfaa5cadc5b7d2ce22880565f325ef5b533bda4db9588
title: ConnectApi.CloseCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-close-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-close-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a33d0e584e152cc3a30ce51d7defa674bb3fbd513cfab96d59edd6839040ed6
products:
  - Salesforce Platform
---

# ConnectApi.CloseCapability

If a feed element has this capability, users with permission can close it.

Users can’t edit (specifically the feed item body or title), comment on, or delete a closed feed element. If the closed feed element is a poll, users can’t vote on it. Users can’t edit (specifically the comment body) or delete a comment on a closed feed element or select or remove it as best answer.

Admins and moderators can edit and delete closed feed elements and comments on closed feed elements. Admins and moderators can select or remove the best answer status on comments on closed feed elements.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canContextUser​UpdateIsClosed`|Boolean|Specifies whether the context user has permission to set the feed element to closed (`true`) or not (`false`).|43.0|
|`isClosed`|Boolean|Specifies whether the feed element is closed (`true`) or not (`false`).|43.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

