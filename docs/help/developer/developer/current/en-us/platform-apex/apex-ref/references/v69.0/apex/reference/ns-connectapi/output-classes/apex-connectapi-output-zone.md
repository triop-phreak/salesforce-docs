---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be93fcdd648f576ab90a36b0fddd61ea525f97949e116502533b2469dd3bc708
title: ConnectApi.Zone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-zone.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-zone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f11f89cba9df3c954f9ac3013bb74f6b8ce998df0f99cf1e094732186607a0b2
products:
  - Salesforce Platform
---

# ConnectApi.Zone

Information about a Chatter Answers zone.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`description`|String|The description of the zone.|29.0|
|`id`|String|The zone ID.|29.0|
|`isActive`|Boolean|Indicates whether or not the zone is active.|29.0|
|`isChatterAnswers`|Boolean|Indicates whether or not the zone is available for Chatter Answers.|29.0|
|`name`|String|Name of the zone.|29.0|
|`url`|String|The URL of the zone.|30.0|
|`visibility`|`ConnectApi.​ZoneShowIn`|Zone visibility type.<ul><li>`Community`—Available in an Experience Cloud site.</li><li>`Internal`—Available internally only.</li><li>`Portal`—Available in a portal.</li></ul>|29.0|
|`visibilityId`|String|If the zone is available in a site, this property contains the ID of the site. If the zone is available to all sites, this property contains the value `All`.|29.0|

**See Also**  


-   [ConnectApi.ZonePage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-zonepage.md)

