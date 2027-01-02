---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3fec8f841fd4253a43e27fe52213deb37df0e976eab1f1822f571e1bcce5a06
title: OpportunityRelatedDeleteLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunityrelateddeletelog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunityrelateddeletelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cba96f7a656fbf2495878882ab1c1597a913b08857f4a4d13ea26f3716ad005
products:
  - Salesforce Platform
---

# OpportunityRelatedDeleteLog

Represents an audit log of the deletion of opportunity-related child records, such as opportunity team members, product splits, or opportunity splits. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityRelatedDeleteLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunityrelateddeletelog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataType`|Data Type|picklist| |255| | |
|`DeleteLog`|Opportunity Related Delete Log Name|string| |255| | |
|`FieldName`|Field Name|picklist| |255| | |
|`Id`|Opportunity Related Delete Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`Parent`|Parent|string| |18| | |
|`SobjectType`|SobjectType|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|anyType| |255| | |

