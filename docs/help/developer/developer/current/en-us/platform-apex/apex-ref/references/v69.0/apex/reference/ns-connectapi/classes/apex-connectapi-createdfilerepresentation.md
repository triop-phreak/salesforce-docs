---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bef7da5c7d213fafab088c62fc8b8f3767f2544196e178757aa06860d87c575
title: ConnectApi.CreatedFile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-createdfilerepresentation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-createdfilerepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42992caaf6790969d8d351e083b24994600b8bc8d692ab004da29971fcf06d70
products:
  - Salesforce Platform
---

# ConnectApi.CreatedFile

Represents a single file created during a FetchOptimizationFiles operation. Contains the ID of the Content Version record created in the org and an indicator of whether the creation succeeded.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentVersionId`|String|The id of the content version created in the org for this file.|66.0|
|`success`|Boolean|Indicates whether the file was created successfully. Returns true if the Content Version record was created without errors.|66.0|

