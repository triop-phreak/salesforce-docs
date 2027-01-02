---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17c58aaaf12911e54beb9c4050ab99e9523838ea973a9d29ae60ea44506f8092
title: ConnectApi.ManagedContentJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-job.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce94ac3a71ab187f1849b2b3dc32f243be6c3e18fdaaf2d816c24bdc433bb0c1
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentJob

Information about a managed content import or export job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`createdBy`|[`ConnectApi.​ManagedContent​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-user-summary.md)|ID of the user who created the managed content job.|68.0|
|`createdDate`|Datetime|Date when the managed content job was created.|68.0|
|`errorBodyUrl`|String|URL to the error content body of the job.|68.0|
|`id`|String|ID of the managed content job.|68.0|
|`inputBodyUrl`|String|URL to the input content body of the job.|68.0|
|`jobType`|[`ConnectApi.​ManagedContent​JobType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimanagedcontentjobtype)|Type of managed content job.|68.0|
|`lastModifiedBy`|String|ID of the user who most recently modified the managed content job.|68.0|
|`lastModifiedDate`|Datetime|Date when the managed content job was most recently modified.|68.0|
|`lastStatusUpdateDate`|Datetime|Date when the status of the job was most recently updated.|68.0|
|`name`|String|Name of the job.|68.0|
|`outputBodyUrl`|String|URL to the output content body of the job.|68.0|
|`startDate`|Datetime|Start date of the managed content job.|68.0|
|`status`|[`ConnectApi.​ManagedContent​JobStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimanagedcontentjobstatus)|Status of the managed content job.|68.0|

**See Also**  


-   [getContentJob(jobId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#getcontentjobjobid)

