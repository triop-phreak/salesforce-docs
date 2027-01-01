---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e14f0cde010a5ff0b0238f0b42f048a27adf5c045b1309d8fadd94fce49a061b
title: ConnectApi.ManagedContentJob
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_job.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_job.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13918fa20bcb967b54735ada2ac88f3df8e57e2162ac6eb9a43537cdb9d24503
description: Information about a managed content import or export job.
---
# ConnectApi.ManagedContentJob

Information about a managed content import or export job.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| createdBy | [ConnectApi.​ManagedContent​UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_user_summary.htm "Information about the user who created or modified the content.") | ID of the user who created the managed content job. | 68.0 |
| createdDate | Datetime | Date when the managed content job was created. | 68.0 |
| errorBodyUrl | String | URL to the error content body of the job. | 68.0 |
| id | String | ID of the managed content job. | 68.0 |
| inputBodyUrl | String | URL to the input content body of the job. | 68.0 |
| jobType | [ConnectApi.​ManagedContent​JobType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentJobTypeEnum) | Type of managed content job. | 68.0 |
| lastModifiedBy | String | ID of the user who most recently modified the managed content job. | 68.0 |
| lastModifiedDate | Datetime | Date when the managed content job was most recently modified. | 68.0 |
| lastStatusUpdateDate | Datetime | Date when the status of the job was most recently updated. | 68.0 |
| name | String | Name of the job. | 68.0 |
| outputBodyUrl | String | URL to the output content body of the job. | 68.0 |
| startDate | Datetime | Start date of the managed content job. | 68.0 |
| status | [ConnectApi.​ManagedContent​JobStatus](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedContentJobStatusEnum) | Status of the managed content job. | 68.0 |

#### See Also

- [getContentJob(jobId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_getContentJob_1 "Get information about an import or export job.")