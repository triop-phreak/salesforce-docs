---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b88ec9e9e7f40d938b12e227f016c0722eae26a7da5c4ca2cfbc187382928de
title: ActiveProfileMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activeprofilemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activeprofilemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34771770df4ee6d72ea0072b70a7ce2af63e33081979ad3c16bba0b89f6e672e
products:
  - Salesforce Platform
---

# ActiveProfileMetric

Represents the profile associated with the active, assigned, and purchased user licenses. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActiveProfileMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_activeprofilemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveUserCount`|Active User Count|int|9| | | |
|`AssignedUserCount`|Assigned User Count|int|9| | | |
|`Id`|Active Profile Metric ID|id| |18| | |
|`MetricsDate`|Metrics Date|date| | | | |
|`ProfileId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserLicenseId`|User License ID|reference| |18| | |

