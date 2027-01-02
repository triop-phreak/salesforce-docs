---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a6e9021bc59f0ae83f196a8be341fba501a5025f0e78a67467f7108218cf11f
title: Patient Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-patient-update-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-patient-update-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc5d26c2c9f9be5c2ce8175420c3418d04fe1bb5382dce4947f339b8edaf3268
products:
  - Life Sciences
---

# Patient Update

Output representation of result after a Patient FHIR resource is updated.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|Integer|The error in case of failure.|Small, 53.0|53.0|
|`errorCode`|Integer|The error code in case of failure.|Small, 53.0|53.0|
|`errorMessage`|String|The error message in case of failure.|Small, 53.0|53.0|
|`status`|String|Specifies the status of the request.<br/>Possible values are:<br/><ul><li>`Failure`—Specifies that the update request of the Patient FHIR resource couldn’t be completed.</li><li>`PartialSuccess`—Specifies that the update request of the Patient FHIR resource is partially completed.</li><li>`Success`—Specifies that the update request of the Patient FHIR resource is successfully completed.</li></ul>|Small, 53.0|53.0|

