---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 864e8d8e6456ae3349c423a46ec728f8085b1bf0a575102df84a1fb801e6ce64
title: Playbook Chunk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-playbook-chunk.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-playbook-chunk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 283fd5261ab3f6b42fd1783b4451d8ccb2ee1b0771dfcb82d4f9862edf84ca8c
products:
  - Salesforce Contracts
---

# Playbook Chunk

Output representation of a single playbook content chunk and its similarity score.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`chunkText`|String|Text content of the chunk.|Big, 68.0|68.0|
|`contentDocument​Id`|String|ID of the content document that contains this chunk.|Big, 68.0|68.0|
|`contentDocument​Title`|String|Title of the content document.|Big, 68.0|68.0|
|`score`|Double|Similarity score of the chunk to the query.|Big, 68.0|68.0|

## JSON Example


```nolang
{
  "chunkText" : "Either party may terminate this agreement by providing 30 days' written notice.",
  "contentDocumentId" : "069xx0000004C92GAE",
  "contentDocumentTitle" : "Master Services Agreement Template",
  "score" : 0.8734
}
```

