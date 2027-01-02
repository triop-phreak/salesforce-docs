---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcd67c910078dc2a1c57ed800bf991161b9135aa092e78f7471dba8ed3b66bb1
title: ConnectApi.UserActivitiesJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-activities-job.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-activities-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77d2bce23f61915da4d16ca5deb2afd72d277cbc58ca712ce941208514713cc0
products:
  - Salesforce Platform
---

# ConnectApi.UserActivitiesJob

User activities job.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`jobToken`|String|Token that identifies the user activities job.|42.0|
|`jobType`|String|Type of user activities job. Value is `export` or `purge`.|42.0|
|`message`|String|Message describing the status and expected outcome of the job.<br/>When the job completes, you receive an email with information about the Salesforce file that contains [`ConnectApi.UserActivityCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-activity-collection.md).|42.0|

**See Also**  


-   [exportUserActivities(communityId, userId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#exportuseractivitiescommunityid-userid)
-   [purgeUserActivities(communityId, userId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#purgeuseractivitiescommunityid-userid)

