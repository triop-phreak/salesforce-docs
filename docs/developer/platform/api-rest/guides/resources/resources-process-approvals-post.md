---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41d195fca48d5350269259db574f0e9d16fd82777edb0b8c6e2873409382fd3b
title: Submit, Approve, or Reject Process Approvals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-approvals-post.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-approvals-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3281bf0eb8f6a81041d68f2b23cfb658510da9a45e1f100d058c03e51fc2d4a
products:
  - Salesforce Platform
---

# Submit, Approve, or Reject Process Approvals

Submits a particular record both if its entity supports an approval process and the entity has a defined approval process. Records can be approved and rejected if the current user is an assigned approver. This resource is available in REST API version 30.0 and later.

When using a POST request to do bulk approvals, the requests that succeed are committed and the requests that don’t succeed send back an error.

## Syntax

**URI:** `/services/data/vXX.X/process/approvals/`

**Formats:** JSON, XML

**HTTP methods:** POST

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

**Request body**

The request body contains an array of process requests that contain the following information:

|Name|Type|Description|
|----|----|-----------|
|`actionType`|string|Represents the kind of action to take: Submit, Approve, or Reject.|
|`contextActorId`|ID|The ID of the submitter who’s requesting the approval record.|
|`contextId`|ID|The ID of the record to submit for approval.|
|`comments`|string|The comment to add to the history step associated with this request.|
|`nextApproverIds`|ID[]|If the process requires specification of the next approval, the ID of the user to be assigned the next request.|
|`processDefinitionNameOrId`|string|The developer name or ID of the process definition.|
|`skipEntryCriteria`|boolean|Determines whether to evaluate the entry criteria for the process (true) or not (false) if the process definition name or ID isn’t null. If the process definition name or ID isn’t specified, this argument is ignored, and standard evaluation is followed based on process order. By default, the entry criteria isn’t skipped if it’s not set by this request.|

**Response body**

The response contains an array of process results that contain the following information:

|Name|Type|Description|
|----|----|-----------|
|`actorIds`|ID[]|IDs of the users who are currently assigned to this approval step.|
|`entityId`|ID|The object being processed.|
|`errors`|Error[]|The set of errors returned if the request failed.|
|`instanceId`|ID|The ID of the ProcessInstance associated with the object submitted for processing.|
|`instanceStatus`|string|The status of the current process instance (not an individual object but the entire process instance). The valid values are “Approved,” “Rejected,” “Removed,” or “Pending.”|
|`newWorkItemIds`|ID[]|Case-insensitive IDs that point to ProcessInstanceWorkitem items (the set of pending approval requests)|
|`success`|boolean|`true` if processing or approval completed successfully.|

## Example

-   See [Submit a Record for Approval](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-process-approvals-submit.md).
-   See [Approve a Record](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-process-approvals-approve.md).
-   See [Reject a Record](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-process-approvals-reject.md).
-   See [Bulk Approvals](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-process-approvals-bulk.md).

