---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df12389de8247bbc9d96fc3d9fef6b4e85713df16c7f70b465917376f933e207
title: Document Template Parent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-document-template-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-template-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40763b981e20565969f4ea74061a4ca24a1ab317cd6936a5ad21f1035ea35f81
products:
  - Salesforce Contracts
---

# Document Template Parent

Output representation of the document template parent record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasMoreVersions`|Boolean|Indicates whether the document template parent record has more draft and archive versions (`true`) or not (`false`).|Small, 60.0|60.0|
|`isActive`|Boolean|Indicates whether the the document template parent record is currently active (`true`) or not (`false`).|Small, 60.0|60.0|
|`lastModifiedDate`|String|Last modified date of the document template parent record.|Small, 60.0|60.0|
|`name`|String|Name of the document template parent record.|Small, 60.0|60.0|
|`namespace`|String|Namespace associated with the document template parent record.|Small, 60.0|60.0|
|`type`|String|Type of the document template parent record.|Small, 60.0|60.0|
|`usageType`|String|Usage type of the document template parent record.|Small, 60.0|60.0|
|`versions`|[Document Template Child](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-template-child.md)[]|List of versions associated to the document template parent record.|Small, 60.0|60.0|

