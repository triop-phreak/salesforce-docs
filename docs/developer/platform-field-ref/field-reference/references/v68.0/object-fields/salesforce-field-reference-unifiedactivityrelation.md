---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 634452723fd2fa5744159ae438ce62163ddf42361929df3f9989a47327dd0f6f
title: UnifiedActivityRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedactivityrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedactivityrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e1e1fa03d69247a89110f0264d038f413024c99c97031b576f7b16de5336ff
products:
  - Salesforce Platform
---

# UnifiedActivityRelation

Represents a relationship between an activity and a related record that’s a target or topic of the activity. For example, a related record can be an opportunity, account, and so on. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedActivityRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedactivityrelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityId`|Unified Activity ID|reference| |18| | |
|`Id`|Unified Activity Relation ID|id| |18| | |
|`RelatedId`|Related Record ID|reference| |18| | |

