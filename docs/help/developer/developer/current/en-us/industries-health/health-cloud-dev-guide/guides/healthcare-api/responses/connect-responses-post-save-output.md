---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05cc27f5029c26dfa16b483d0827caf28104e0757222bd0d1120c168ad311f7f
title: Post Save Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-post-save-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-post-save-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5920bfcc0e149c2dc076a6cb72c1e92b5e8f180c0f242eb98d8adad84be788f
products:
  - Health
---

# Post Save Output

The response representation containing subsequent processing workflow responses.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`version`|String|The configuration model schema identity value.|
|`isSuccess`|Boolean|Indicates if subsequent flow rules finished executing without error.|
|`data`|String|Optional customized context metrics string tracking custom action processing results.|
|`errors`|List​\<Node​Error>|A detailed layout array itemizing follow-up flow process failures.|

