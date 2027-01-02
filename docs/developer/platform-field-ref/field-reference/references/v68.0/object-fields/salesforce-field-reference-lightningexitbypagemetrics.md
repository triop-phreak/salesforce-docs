---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b0c2d39aeeaedab6de8e309a975ec7aa9201716594f4d7ffd8d25675f6e6fda
title: LightningExitByPageMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-lightningexitbypagemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-lightningexitbypagemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 509c356e6e368f7f760fe5d652c3f0664c217c5c252997553d8b4043b076f0a5
products:
  - Salesforce Platform
---

# LightningExitByPageMetrics

Represents frequency metrics about the standard pages within which users switched from Lightning Experience to Salesforce Classic. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LightningExitByPageMetrics](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lightningexitbypagemetrics.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Lightning Exit By Page Metrics ID|id| |18| | |
|`MetricsDate`|Metrics Date|date| | | | |
|`PageName`|Page Name|string| |40| | |
|`RecordCount`|Record Count|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

