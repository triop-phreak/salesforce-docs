---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0234a76d32df99517812c41cb590778ece7122a98a2657dab9c653010cbba0e7
title: LoginGeo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-logingeo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-logingeo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e198e95ef7bae43ca5bba487edd35e69db1e3867444908e490ccd4608873f604
products:
  - Salesforce Platform
---

# LoginGeo

Represents the geographic location of the user’s IP address for a login event. Due to the nature of geolocation technology, the accuracy of geolocation fields (for example, country, city, postal code) may vary. This object is available in API version 34.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LoginGeo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_logingeo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`City`|City|string| |200| | |
|`Country`|Country|string| |200| | |
|`CountryIso`|Country Code|string| |3| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Login Geo Data ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|0|
|`LoginTime`|Login Time|datetime| | | | |
|`Longitude`|Longitude|double| | |18|0|
|`PostalCode`|Postal Code|string| |20| | |
|`Subdivision`|Subdivision|string| |200| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

