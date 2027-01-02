---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 699f6ccff8ed92d52bcba3107ae72865a2d2fe270e81e6e21dab1f2eca84c844
title: Object Details Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-connect-responses-output-object-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-connect-responses-output-object-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de2d3c470f1c6670ef4d59f2300f93d91907790e5ef592b00e29283e13c15ee4
products:
  - Automotive
---

# Object Details Output

Represents the details of the transformation object.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorReason`|String|Indicates the reason for transformation failure.|Small, 55.0|55.0|
|`inputIds`|String[]|The record IDs of the input object corresponding to the output object.|Small, 55.0|55.0|
|`isSuccess`|Boolean|Indicates if the transformation is successful (`true`) or not (`false`).|Small, 55.0|55.0|
|`outputId`|String|The output record ID.|Small, 55.0|55.0|

