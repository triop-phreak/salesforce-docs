---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1fe65c32e6de85135e2c54f10924c634365766b6a8688905583769f6d678ee0
title: ActiveFeatureLicenseMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activefeaturelicensemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activefeaturelicensemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f84b27e9f7ef2e782632c1a3896ce503c543e2bf1c710655b066ae16a343066
products:
  - Salesforce Platform
---

# ActiveFeatureLicenseMetric

Represents the number of active, assigned, and purchased feature licenses in the org. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActiveFeatureLicenseMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_activefeaturelicensemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveUserCount`|Active User Count|int|9| | | |
|`AssignedUserCount`|Assigned User Count|int|9| | | |
|`FeatureType`|Primary Grain|picklist| |40| | |
|`Id`|Active Feature License Metric ID|id| |18| | |
|`MetricsDate`|Metrics Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLicenseCount`|Total License Count|int|9| | | |

