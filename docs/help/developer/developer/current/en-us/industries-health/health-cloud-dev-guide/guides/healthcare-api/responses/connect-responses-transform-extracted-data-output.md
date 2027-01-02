---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21d2fd480b9f9c7752d21bc545c7c64734f7c185b71eb11d50798a89d15281f4
title: Transform Extracted Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-transform-extracted-data-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-transform-extracted-data-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da24f216f7a6ed134b851b25484dda7517af952f3dc45d4395bd7c84ba5760ed
products:
  - Health
---

# Transform Extracted Data

The status outcome tracking structural hierarchical objects ready for downstream staging.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`version`|String|Output structure schema configuration tracker.|
|`isSuccess`|Boolean|Indicates if the transformation execution was processed cleanly without failure.|
|`data`|Hierarchical Model|The tree layout map organizing parameters into target Salesforce fields.|
|`errors`|List\<TransformErrorDetail>|A specific collection list containing configuration mapping breakdowns.|

