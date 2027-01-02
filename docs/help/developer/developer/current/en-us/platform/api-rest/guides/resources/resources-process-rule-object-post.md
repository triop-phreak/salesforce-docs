---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 995f54a25cfa1020d07385c6f9835f25f78ca0d7a5448aa075bcce93244c756f
title: Trigger a Process Rule for an sObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rule-object-post.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rule-object-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52cb26a91148185c3d020dd622352ae8d500407737b7ae42a508dd8439a6df7b
products:
  - Salesforce Platform
---

# Trigger a Process Rule for an sObject

Triggers an active workflow rule regardless of the evaluation criteria.

**URI:** `/services/data/vXX.X/process/rules/sObjectName/workflowRuleId`

**Available since release:** 30.0

**Formats:** JSON, XML

**HTTP methods:** POST

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

**Request body:** None required

**Example usage**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/process/rules/Account/01XXX000000XxxXXX -H "Authorization: Bearer token"
```

**Example JSON response body**

```nolang

{
  "errors" : null,
  "success" : true
}
```

