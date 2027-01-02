---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6911e78ccfaea8f7c427ca5e09e22ee5025b8b12f7169c3f050a1e1e914d5044
title: Playbook Contents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-playbook-contents-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-playbook-contents-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d16db82907e116c83da517b27d9cade2822ac97ec63f5a2c6cc69e916ddce10
products:
  - Salesforce Contracts
---

# Playbook Contents

Output representation that contains the playbook version ID and the matching content chunks.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`chunks`|[Playbook Chunk](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-playbook-chunk.md)[]|List of matching content chunks.|Big, 68.0|68.0|
|`playbookVersion​Id`|String|ID of the playbook version.|Big, 68.0|68.0|

## JSON Example


```nolang
{
  "chunks" : [ {
    "chunkText" : "Either party may terminate this agreement by providing 30 days' written notice.",
    "contentDocumentId" : "069xx0000004C92GAE",
    "contentDocumentTitle" : "Master Services Agreement Template",
    "score" : 0.8734
  }, {
    "chunkText" : "Payment is due within 45 days of the invoice date.",
    "contentDocumentId" : "069xx0000004C92GAE",
    "contentDocumentTitle" : "Master Services Agreement Template",
    "score" : 0.8021
  } ],
  "playbookVersionId" : "00OEE000003530L2AQ"
}
```

