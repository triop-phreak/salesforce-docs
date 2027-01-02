---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21f76c6d0faa734ae74b830787edc5024932669d25ee65b4befe87ca7b969a62
title: Time Slot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-time-slot.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-time-slot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2df884683250938fbc3ca00c11ac90e34d4f65ed02f8290ff2b48cc5011ed604
products:
  - Consumer Goods
---
# Time Slot

This object contains only existing fields. The Consumer Goods Cloud Enhanced Platform Data Model adds no new fields.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`DayOfWeek`|Stores the weekday that the sales representative works. Decides the working days for planning.|Yes|
|`EndTime`|Stores the time when the workday of the sales representative ends.|Yes|
|`OperatingHoursId`|Links the slots to the operating hours of the user.|Yes|
|`StartTime`|Stores the time when the workday of the sales representative begins.|Yes|
|`Type`|Stores the kind of slot. Only normal working slots are supported.||
