---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 961a17fb44b08f0f4fe82934d010a13b125ac9f3593decb127f575b852f88f43
title: Program Enrollment Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-program-enrollment-result.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-program-enrollment-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27cf0e805128ba6458aaec20a68f95a2fdbf13586377348e07949bcd97116126
products:
  - Life Sciences
---

# Program Enrollment Result

Result containing details of all patient enrollment status. If there is success, it contains `id` of new records created for each patient.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`careProgramEnrollmentResults`|[Care Program Enrollment Result](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-program-enrollment-result.md)[]|A list containing the results of all the patient enrollments.|Small, 46.0|46.0|
|`error`|[Error Message](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-error-output.md)|Error output containing the code and the message text.|Small, 46.0|46.0|
|`isSuccess`|Boolean|Indicates whether the enrollment was successful.|Small, 46.0|46.0|

