---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd4a52cea14d1ad8dce6e23a14e7ff759e765319bc01afb38733b9450f2392c2
title: TenantUsageEntitlement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-tenantusageentitlement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-tenantusageentitlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee10ab0905cc885d3a9d555444ae28a1333258430a337fda5867f3a6e3079d22
products:
  - Salesforce Platform
---

# TenantUsageEntitlement

Represents a data structure that contains information about the features or functionalities that a Salesforce org has access to. This object is available in API version 28.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TenantUsageEntitlement](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_tenantusageentitlement.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AmountUsed`|Amount Used|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentAmountAllowed`|Current Amount Allowed|double| | |18|0|
|`EndDate`|End Date|date| | | | |
|`Frequency`|Frequency|picklist| |255| | |
|`HasRollover`|Has Rollover|boolean| | | | |
|`Id`|Tenant Usage Entitlement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPersistentResource`|Is Persistent Resource|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Setting Label|string| |255| | |
|`OverageGrace`|Overage Grace|percent| | |5|2|
|`ResourceGroupKey`|Resource Group Key|string| |120| | |
|`Setting`|Setting|string| |120| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageDate`|Usage Date|datetime| | | | |

