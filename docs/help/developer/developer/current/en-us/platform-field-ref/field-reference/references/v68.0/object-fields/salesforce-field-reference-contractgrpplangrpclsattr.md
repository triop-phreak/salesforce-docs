---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84a5d4fcf6617f6d22517777b6df5ff10fdb0d5c83fce844c4e697f3364b8023
title: ContractGrpPlanGrpClsAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contractgrpplangrpclsattr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contractgrpplangrpclsattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b0963124e54526a5cd60c4dc7b336f791b6667fae5f8e26c9f12052fd500c5
products:
  - Salesforce Platform
---

# ContractGrpPlanGrpClsAttr

Represents a view of the attributes selected for each contract group plan group class. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ContractGrpPlanGrpClsAttr in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeName`|Name|string| |255| | |
|`AttributePicklistValueId`|Attribute Picklist Value ID|reference| |18| | |
|`ContractGroupPlanGroupClassId`|Contract Group Plan Group Class ID|reference| |18| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Contract Group Plan Group Class Attribute ID|id| |18| | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Value`|Value|string| |255| | |

