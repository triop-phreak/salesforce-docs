---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edb1ce72c9a01da52994e7637d4c6519a8198704cc657b107950ba54f570b21b
title: Save Recommendation Decision Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/responses/connect-responses-status.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-responses-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35c677aee2bb48c03f6ef526a512ca6849e6ce660a9ecebe8f9405b63c10e528
products:
  - Consumer Goods
---

# Save Recommendation Decision Status

Output representation of the status of the save recommendation decision.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The HTTP POST response code.|Small, 51.0|51.0|
|`message`|String|Get Error Message. Indicates whether the call succeeded or failed, and in case of failure also provides the reason.|Small, 51.0|51.0|
|`successCount`|Integer|The total number of the recommendations that were processed successfully.|Small, 51.0|51.0|
|`totalRecommendations`|Integer|The total number of the input recommendations.|Small, 51.0|51.0|

