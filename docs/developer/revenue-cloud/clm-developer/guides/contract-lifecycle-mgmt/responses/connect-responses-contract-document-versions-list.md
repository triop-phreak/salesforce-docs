---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c74e7cb610407d8748146cb1e030c005b1ae9d1bbed2615c4514f770a6886e72
title: Contract Document Versions List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-contract-document-versions-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-contract-document-versions-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ae913f19a38b8106517c6d5cd03e833cd5a923dbf62d9b8da3e4d76c3b66022
products:
  - Salesforce Contracts
---

# Contract Document Versions List

Contract document versions record list.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contractId`|String|Contract ID for which list of contract document versions fetched.|Big, 56.0|56.0|
|`data`|[Contract Document Version Response[]](connect-responses-contract-document-version.md)|List of contract document versions details related to the contract.|Big, 56.0|56.0|

