---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 719f75f5e99e088eb89f6e0c59253116680d3904853240850516664ea2e47982
title: UnifiedActvtyInsightKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unifiedactvtyinsightkeyword.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unifiedactvtyinsightkeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0131cdfb429de1f11a2bca024c19c530b71a2fd17304d107853965572b0b5922
products:
  - Salesforce Platform
---

# UnifiedActvtyInsightKeyword

Represents a keyword in a communication that triggered the activity insight. This object is available for reports and dashboards in the Winter ’24 release and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnifiedActvtyInsightKeyword](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedactvtyinsightkeyword.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ExternalId`|External ID|string| |255| | |
|`Id`|Unified Activity Insight Keyword ID|id| |18| | |
|`InsightId`|Unified Activity Insight ID|reference| |18| | |
|`Keyword`|Keyword|string| |80| | |
|`Occurrences`|Occurrences|int|9| | | |

