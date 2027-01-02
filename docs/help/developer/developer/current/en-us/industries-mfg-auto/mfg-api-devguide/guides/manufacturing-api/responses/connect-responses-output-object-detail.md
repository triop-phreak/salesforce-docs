---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da4b7735cfcf2572e16fe4bb6ab2aced4583b698136c4a3d4c4381c7154760b2
title: Object Details Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-output-object-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-output-object-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de2d3c470f1c6670ef4d59f2300f93d91907790e5ef592b00e29283e13c15ee4
products:
  - Manufacturing
---

# Object Details Output

Represents the details of the transformation object.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorReason`|String|Indicates the reason for transformation failure.|Small, 55.0|55.0|
|`inputIds`|String[]|The record IDs of the input object corresponding to the output object.|Small, 55.0|55.0|
|`isSuccess`|Boolean|Indicates if the transformation is successful (`true`) or not (`false`).|Small, 55.0|55.0|
|`outputId`|String|The output record ID.|Small, 55.0|55.0|

