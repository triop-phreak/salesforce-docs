---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51d8ac0a59bbf0791189e5e8e8980f9df625e7d10f758e7488d8611066af6b88
title: Content Document List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-content-document-list-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-document-list-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8f4d3ed10fd78e39e16fc328855568d721c28b66e6b061e42f54ba543575b7b
products:
  - Salesforce Contracts
---

# Content Document List

Output representation of the content document record list.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contractDocument​VersionId`|String|Contract document version ID for which list of content documents is fetched.|Big, 56.0|56.0|
|`data`|[Content Document](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-document.md)[]|List of content document details related to the contract document version.|Big, 56.0|56.0|

