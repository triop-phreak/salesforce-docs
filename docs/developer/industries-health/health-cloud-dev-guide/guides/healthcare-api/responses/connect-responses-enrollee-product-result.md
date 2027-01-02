---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 619e45a6dd25d7c23491249de9fc6f46b44f79ce3c92c4f3e24dc74bd469cf5e
title: Enrollee Product Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-enrollee-product-result.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-enrollee-product-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 165233c13a76480c3ac89d4298c613ef3f3e1dc10b233a029ba3c33ae63ab51d
products:
  - Life Sciences
---

# Enrollee Product Result

Details about the enrollee’s products.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Message](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-error-output.md)|Error code and message.|Small, 46.0|46.0|
|`isSuccess`|Boolean|Indicates if the operation was a success.|Small, 46.0|46.0|
|`productId`|String|Id of the care program product.|Small, 46.0|46.0|
|`providerId`|String|Id of the care program provider.|Small, 46.0|46.0|
|`created`|Boolean|Indicate if the record was created.|Big, 46.0|46.0|
|`id`|String|Id for the newly created `CareProgramEnrolleeProduct` record.|Big, 46.0|46.0|
|`objectType`|String|The type of the object created. In this case, it is `CareProgramEnrolleeProduct`.|Big, 46.0|46.0|
|`status`|String|Indicates the status of the record creation.|Big, 46.0|46.0|

