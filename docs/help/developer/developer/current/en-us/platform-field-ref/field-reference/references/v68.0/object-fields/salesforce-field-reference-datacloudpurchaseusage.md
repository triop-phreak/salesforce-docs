---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec2934406c0a0c944e38d006bb271589c7ab287de60c8f7ea4b17e98b6a9a140
title: DatacloudPurchaseUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datacloudpurchaseusage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datacloudpurchaseusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f757e880078c316f551172d0fd65cc621187a22711be968b0891e8f822f97b2f
products:
  - Salesforce Platform
---

# DatacloudPurchaseUsage

Represents an object used to identify and track Data.com record purchases. This object is available in API version 30.0 or later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DatacloudPurchaseUsage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datacloudpurchaseusage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DatacloudEntityType`|Data.com Object Type|picklist| |255| | |
|`Description`|Description|string| |255| | |
|`Id`|Data.com Usage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Sequence ID|string| |255| | |
|`PurchaseType`|Data.com Purchase Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Usage`|Purchase Count|double| | |18|0|
|`UserId`|User ID|reference| |18| | |
|`UserType`|Data.com Usage Type|picklist| |255| | |

