---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc41030b479a9f86454096c45153d85ede002c720387562167ad593e295533f3
title: Get a List of Process Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-process-rules.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-process-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 494be16b8a15473e26b965cbe4860506bcb825e4f89307886b531740386f7d7b
products:
  - Salesforce Platform
---

# Get a List of Process Rules

Use the Process Rules resource to get information about process rules.

## Example usage

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/process/rules/ -H "Authorization: Bearer token"
```

## Example request body

none required

## Example JSON response body

```nolang

{
  "rules" : {
    "Account" : [ {
      "actions" : [ {
        "id" : "01VD0000000D2w7",
        "name" : "ApprovalProcessTask",
        "type" : "Task"
      } ],
      "description" : null,
      "id" : "01QD0000000APli",
      "name" : "My Rule",
      "namespacePrefix" : null,
      "object" : "Account"
    } ]
  }
}
```

