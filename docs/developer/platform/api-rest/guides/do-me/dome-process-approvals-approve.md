---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f78415f686cf75479e5946cd165fddaf2c43c50280f77431359f3d5495b11a5c
title: Approve a Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-process-approvals-approve.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals-approve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dd2df4705aaa4e78018b30d624df899be26b7476e6e24d3960498b3ada4210c
products:
  - Salesforce Platform
---

# Approve a Record

Use the Process Approvals resource to approve a record or a collection of records. Each call takes an array of requests. The current user must be an assigned approver. The contextId is ID of the record to submit for approval..

## Example usage

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/process/approvals/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d @approve.json"
```

## Example request body approve.json file

```nolang
{
  "requests" : [{
    "actionType" : "Approve",
    "contextId" : "04iD0000000Cw6SIAS",
    "nextApproverIds" : ["005D00000015rY9"],
    "comments" : "this record is approved"}]
}
```

## Example JSON response body

```nolang

[ { 
  "actorIds" : null,
  "entityId" : "001D000000I8mImIAJ",
  "errors" : null,
  "instanceId" : "04gD0000000CvmAIAS",
  "instanceStatus" : "Approved",
  "newWorkitemIds" : [ ],
  "success" : true 
} ] 
```

