---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fa199207fd91de98033b9b46aff622a5186b3685f5f39e4a5f2232c216401db
title: Care Program Enrollment Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-care-program-enrollment-result.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-program-enrollment-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 985d5a2b4c03f44b5d3daec05877de688c893c8e7ee857458c93391a648d8d48
products:
  - Life Sciences
---

# Care Program Enrollment Result

Result containing details about a single patient enrollment.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`enrolleeProducts`|[Enrollee Product Result](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-enrollee-product-result.md)[]|A list containing results of care program enrollee products creation for each enrollee.|Small, 46.0|46.0|
|`enrollmentCard`|[Enrollment Card Result](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-enrollment-card-result.md)|Results of care program enrollment card creation for the enrollee.|Small, 46.0|46.0|
|`error`|[Error Message](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-error-output.md)|Error code and message.|Small, 46.0|46.0|
|`isSuccess`|Boolean|Indicates if the operation was a success.|Small, 46.0|46.0|
|`created`|Boolean|Indicate if the record was created.|Big, 46.0|46.0|
|`id`|String|Id for the newly created `CareProgramEnrollee` record.|Big, 46.0|46.0|
|`objectType`|String|The type of the object created. In this case, it is `CareProgramEnrollee`.|Big, 46.0|46.0|
|`status`|String|Indicates the status of the record creation.|Big, 46.0|46.0|

