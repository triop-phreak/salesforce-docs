---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5271b52bc777d202fde613a2f9a7d55d1e83b4a4e9a78f173779d9c6cbe33115
title: Patient Upsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-patient-upsert-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-upsert-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1525565281049d78d721af092f5c615e5a93e4b6335a037a87ac30779dbd953a
products:
  - Life Sciences
---

# Patient Upsert

Output representation of result after a Patient FHIR resource is created.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|Integer|The error code in case of failure.|Small, 53.0|53.0|
|`errorMessage`|String|The error message in case of failure.|Small, 53.0|53.0|
|`failedCount`|Integer|Specifies the failed count number.|Small, 53.0|53.0|
|`failedRecords`|[FHIR Patient](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-patient-output.md)[]|Represents the failed records.|Small, 53.0|53.0|
|`status`|String|Specifies the status of the request.<br/>Possible values are:<br/><ul><li>`Failure`—Specifies that the upsert request of the Patient FHIR resource couldn’t be completed.</li><li>`Success`—Specifies that the upsert request of the Patient FHIR resource is successfully completed.</li></ul>|Small, 53.0|53.0|
|`successRecords`|[FHIR Patient](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-patient-output.md)[]|Represents the records that got successfully created.|Small, 53.0|53.0|

