---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b2d8b521de388bd471224a19af25484772cc7d89afb191f904fc84eea69f602
title: ActivePermSetLicenseMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activepermsetlicensemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activepermsetlicensemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0635acd18965a8959db8cebb1bb91cc5f1c111615155f0a78a5bfb51dba1b2ac
products:
  - Salesforce Platform
---

# ActivePermSetLicenseMetric

Represents the number of active, assigned, and purchased permission set licenses in the org. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActivePermSetLicenseMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_activepermsetlicensemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveUserCount`|Active User Count|int|9| | | |
|`AssignedUserCount`|Assigned User Count|int|9| | | |
|`DeveloperName`|Permission Set License Developer Name|string| |255| | |
|`Id`|Active Permission Set License Metric ID|id| |18| | |
|`MasterLabel`|Permission Set License Master Label|string| |255| | |
|`MetricsDate`|Metrics Date|date| | | | |
|`PermissionSetLicenseId`|Permission Set License ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLicenses`|Total License Count|int|9| | | |

