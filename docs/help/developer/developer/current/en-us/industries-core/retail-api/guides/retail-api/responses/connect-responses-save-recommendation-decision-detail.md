---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78c359abfb66f762c3c5ff5ec2fdd59ab7a081269e51187955aec068d7e80b27
title: Save Recommendation Decision Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/responses/connect-responses-save-recommendation-decision-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-responses-save-recommendation-decision-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d621d4976afa24f54bd655084c3426567ab8095a527d713af95d41badccc145
products:
  - Consumer Goods
---

# Save Recommendation Decision Details

Details of a recommendation for which the recommendation decision is taken.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the recommendation decision is processed successfully for that recommendation.|Small, 51.0|51.0|
|`message`|String|The error message in case of failure.|Small, 51.0|51.0|
|`recommendationId`|String|ID of the recommendation.|Small, 51.0|51.0|

