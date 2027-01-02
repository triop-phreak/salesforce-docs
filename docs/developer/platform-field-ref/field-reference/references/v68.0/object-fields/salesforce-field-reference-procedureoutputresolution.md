---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b94b542fc8d9624e858bf3b5ca981562b3eaba7cc7171d68ef8cf2d06497b43e
title: ProcedureOutputResolution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-procedureoutputresolution.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-procedureoutputresolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de8b24acae088a1993517d4a4923a51ff0044764285ae8f93fbb4463e49edb80
products:
  - Salesforce Platform
---

# ProcedureOutputResolution

Represents the pricing resolution for an pricing element determined using strategy name and formula. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProcedureOutputResolution in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessVertical`|Business Vertical|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Formula`|Formula|string| |255| | |
|`Id`|Procedure Output Resolution ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInternal`|Internal|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PricingElement`|Pricing Element|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

