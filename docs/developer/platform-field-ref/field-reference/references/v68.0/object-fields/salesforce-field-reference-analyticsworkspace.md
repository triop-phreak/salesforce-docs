---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecfde4e5012cc6ec4f561ee1b007c3b6b1b056da7723e001a8014b551305eb62
title: AnalyticsWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-analyticsworkspace.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-analyticsworkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a837be7d5dbdf7379a4ae3130a01281a6892a13168436622c96ef2b29dc36366
products:
  - Salesforce Platform
---

# AnalyticsWorkspace

Represents a Tableau Next workspace. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AnalyticsWorkspace](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_analyticsworkspace.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Analytics Workspace ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |240| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

