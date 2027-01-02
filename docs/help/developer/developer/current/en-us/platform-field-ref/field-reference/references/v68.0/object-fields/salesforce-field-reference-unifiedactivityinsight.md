---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b01a84a6c74e633ad34f1c6e8c97f47e8d71dc4d40b5f21a6d49ac5b37ddcf12
title: UnifiedActivityInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedactivityinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedactivityinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48158036c91dbe471089738c68a29606fd39e1b67c3abfc1dbd400593b0c003d
products:
  - Salesforce Platform
---

# UnifiedActivityInsight

Represents an insight related to a unified activity. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedActivityInsight](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedactivityinsight.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityId`|Unified Activity ID|reference| |18| | |
|`AggregatedKeywordOccurrences`|Aggregated Keyword Occurrences|int|9| | | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Unified Activity Insight ID|id| |18| | |
|`InsightType`|Insight Type|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|User ID|reference| |18| | |
|`Scope`|Scope|picklist| |255| | |

