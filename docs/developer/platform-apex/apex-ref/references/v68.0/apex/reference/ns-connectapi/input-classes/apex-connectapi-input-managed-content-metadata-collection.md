---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34df24cad439da22459a77cac6484af47ba2d6f511b49aee2119a3beef0ca9dc
title: ConnectApi.ManagedContentMetadataCollectionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-metadata-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-metadata-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: becef5320ffe2d34d11b0ba440fe392197d1728430f486b25c43a30d2741a61a
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentMetadataCollectionInput

Input for exposing managed content as metadata.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contentKeyOrIds`|List\<String>|Up to 100 content keys or IDs of the managed content to expose. Duplicates are removed server-side so that they don’t count against the maximum.|Required|68.0|

**See Also**  


-   [exposeContentsAsMetadata(input)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-managedcontent-static-methods.md#exposecontentsasmetadatainput)

