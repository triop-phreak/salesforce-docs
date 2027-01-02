---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c0fe2f186f373f9ca7e059dc65ac7b9fe7a63261a9b15c1e36e9ead094c7a2f
title: ConnectApi.ShiftsFromPatternInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-new-shifts-from-pattern.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-new-shifts-from-pattern.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16c3e78578d0558329ab9c3553c4180879bca90bfb64b5bef182e5cc9a1fc0af
products:
  - Salesforce Platform
---

# ConnectApi.ShiftsFromPatternInput

Shifts from a pattern.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`schedulingEnd​Date`|String|Scheduling end date in YYYY-MM-DD format.<br/>Provide `schedulingEndDate` or `schedulingOccurrences`. Don’t provide both.|Required if `scheduling​Occurrences` isn’t provided|51.0|
|`scheduling​Occurrences`|Integer|Number of scheduling occurrences.<br/>Provide `schedulingEndDate` or `schedulingOccurrences`. Don’t provide both.|Required if `schedulingEnd​Date` isn’t provided|51.0|
|`schedulingStart​Date`|String|Scheduling start date in YYYY-MM-DD format.|Required|51.0|
|`serviceResourceId`|String|ID of the service resource to assign shifts to.<br/>In version 53.0 and later, use `serviceResourceIdList`.|Optional|51.0–52.0|
|`serviceResourceId​List`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of service resource IDs to assign shifts to.|Optional|53.0|
|`serviceTerritoryId`|String|ID of the service territory to assign shifts to.|Optional|51.0|
|`shiftStatus`|String|Status of the shifts. Default values are:<ul><li>`Confirmed`</li><li>`Published`</li><li>`Tentative`</li></ul>Additional status values can be created.|Optional|52.0|

**See Also**  


-   [createShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fieldservice-static-methods.md#createshiftsfrompatternshiftsfrompatterninput-shiftpatternid)
-   [previewShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fieldservice-static-methods.md#previewshiftsfrompatternshiftsfrompatterninput-shiftpatternid)

