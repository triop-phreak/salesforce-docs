---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c666fed12293b5f84a74c7dd0ccffa6fbaa7d9b3832ff4bc23da7a41f0bbb4b
title: ConnectApi.UserMissionActivitiesJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-mission-activities-job.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-mission-activities-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd1636073204e0317d60a9284c23970d6ebc4236e1924df32df03b5da9bb9695
products:
  - Salesforce Platform
---

# ConnectApi.UserMissionActivitiesJob

User mission activities job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`jobToken`|String|Token that identifies the mission user activities job.|45.0|
|`jobType`|String|Type of user activities job, either `export` or `purge`.|45.0|
|`message`|String|Message describing the status and expected outcome of the job.<br/>When the job completes, you receive an email with information about the Salesforce file that contains [`ConnectApi.UserMissionActivityCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-mission-activity-collection.md).|45.0|

