---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0bc03f35bbeccf156d2d7219fa58d8e57484225729f01f1dc6ef69db9169984
title: Enrollment Card Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-enrollment-card-result.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-enrollment-card-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b16728b9eee9216de70a226c4cac5d470721e0c68597f3e42e157ceafa6d575
products:
  - Life Sciences
---

# Enrollment Card Result

Details of the enrollment care for a single enrollee.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Message](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-error-output.md)|Error code and message.|Small, 46.0|46.0|
|`isSuccess`|Boolean|Indicates if the operation was a success.|Small, 46.0|46.0|
|`created`|Boolean|Indicate if the record was created.|Big, 46.0|46.0|
|`id`|String|Id for the newly created `CareProgramEnrollmentCard` record.|Big, 46.0|46.0|
|`objectType`|String|The type of the object created. In this case, it is `CareProgramEnrollmentCard`.|Big, 46.0|46.0|
|`status`|String|Indicates the status of the record creation.|Big, 46.0|46.0|

