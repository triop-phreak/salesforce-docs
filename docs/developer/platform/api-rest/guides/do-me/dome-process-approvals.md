---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa764c0249a83bad864a8932c723bd3cc2e9e2dc5b357e8cd1cf53ba9deb651f
title: Get a List of All Approval Processes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-process-approvals.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-approvals.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ddc9fed118af90a1e3149a2509199d4d06334590b13a8ae3fd0478de33adc36
products:
  - Salesforce Platform
---

# Get a List of All Approval Processes

Use the Process Approvals resource to get information about approvals.

## Example usage

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/process/approvals/ -H "Authorization: Bearer token"
```

## Example request body

none required

## Example JSON response body

```nolang
{
  "approvals" : {
   "Account" : [ {
     "description" : null,
     "id" : "04aD00000008Py9",
     "name" : "Account Approval Process",
     "object" : "Account",
     "sortOrder" : 1
   } ]
  }
}
```

