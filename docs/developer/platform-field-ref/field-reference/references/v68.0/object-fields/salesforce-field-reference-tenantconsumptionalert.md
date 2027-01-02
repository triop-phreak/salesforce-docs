---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b99f86131012453a178b9d8ff1325808acbdc0bf7e4306a6885186681979a7c
title: TenantConsumptionAlert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-tenantconsumptionalert.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-tenantconsumptionalert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eeead0d32e22b14fdf98a459af8b4f4ecc0b293c5539415b20f5ca8b724fd98
products:
  - Salesforce Platform
---

# TenantConsumptionAlert

Stores a record each time a utilization signal is reached for your org's consumption-based products. Each record captures the signal type, the resource that triggered it, and the condition that was met. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AlertScope`|Alert Scope|string| |100| | |
|`AlertStatus`|Status|picklist| |255| | |
|`AlertSubScope1`|Alert Sub Scope 1|string| |100| | |
|`AlertSubScope2`|Alert Sub Scope 2|string| |100| | |
|`AlertTimestamp`|Alert Timestamp|datetime| | | | |
|`AlertType`|Alert Type|string| |100| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Utilization Alert ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsNotificationSent`|Notification Sent|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggerType`|Trigger Type|string| |100| | |
|`TriggerValue`|Trigger Value|int|9| | | |

## TenantConsumptionAlertShare

Sharing for TenantConsumptionAlert.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

