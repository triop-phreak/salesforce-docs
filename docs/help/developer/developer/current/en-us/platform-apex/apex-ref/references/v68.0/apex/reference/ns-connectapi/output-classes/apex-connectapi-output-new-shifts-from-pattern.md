---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bae55ea5f82852b4e0e4c9b78d919f1bdfb88396073214abf2aec9422fee4cd2
title: ConnectApi.ShiftsFromPattern
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-new-shifts-from-pattern.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-new-shifts-from-pattern.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e13941a84c3a1098c1f6444cbfc168573569732f9dfea8055d8d2df8253e1cc
products:
  - Salesforce Platform
---

# ConnectApi.ShiftsFromPattern

Shifts created from a pattern.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`count`|Integer|Total count of created shifts.|51.0|
|`error`|[`ConnectApi.Shifts​FromPatternError`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-shift-pattern-error.md)|Error details for shifts from a pattern.|53.0|
|`isSuccess`|Boolean|Indicates if the request is successful (`true`) or not (`false`).|53.0|
|`recordIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Collection of created shift IDs.|51.0|

**See Also**  


-   [createShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fieldservice-static-methods.md#createshiftsfrompatternshiftsfrompatterninput-shiftpatternid)
-   [previewShiftsFromPattern(shiftsFromPatternInput, shiftPatternId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-fieldservice-static-methods.md#previewshiftsfrompatternshiftsfrompatterninput-shiftpatternid)

