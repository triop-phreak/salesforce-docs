---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1857b393dc9ad1d8b1077e9b903ef901f23f917eef50288b7166892e987cbef
title: AnalyticsWorkspaceAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsworkspaceasset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsworkspaceasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 804bec35c000f910e0cf8ecd8c9340be148d562e8622f4ca9f5fca89d4a62280
products:
  - Salesforce Platform
---

# AnalyticsWorkspaceAsset

Represents a Tableau Next asset in a workspace. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsWorkspaceAsset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsworkspaceasset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivePromotionRequestId`|Data Asset Promotion Request ID|reference| |18| | |
|`AnalyticsWorkspaceId`|Analytics Workspace ID|reference| |18| | |
|`AssetId`|Asset ID|reference| |18| | |
|`AssetType`|Asset Type|picklist| |255| | |
|`AssetUsageType`|Asset Usage Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HistoricalPromotionStatus`|Historical Promotion Status|picklist| |255| | |
|`Id`|Analytics Workspace Asset ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MetadataSourceType`|Metadata Source Type|picklist| |255| | |
|`SourceOrgId`|Organization ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

