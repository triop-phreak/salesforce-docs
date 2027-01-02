---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a5afbf57acc97170dce14311e81b39ed61039a3f2f81696e5534b0e01d00674
title: LightningToggleMetrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-lightningtogglemetrics.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-lightningtogglemetrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b01a88e7b4cd20a9583a264f05bd4f8335f30615fb531296bcc233b7a6814409
products:
  - Salesforce Platform
---

# LightningToggleMetrics

Represents users who switched from Lightning Experience back to Salesforce Classic. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LightningToggleMetrics](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lightningtogglemetrics.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|string| |40| | |
|`Id`|Lightning Toggle Metrics ID|id| |18| | |
|`MetricsDate`|Metrics Date|date| | | | |
|`RecordCount`|Record Count|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

