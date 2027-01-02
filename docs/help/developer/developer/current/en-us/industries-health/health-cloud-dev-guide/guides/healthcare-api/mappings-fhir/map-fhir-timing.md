---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de857e84b08a7cd88880398298145af522da64524fb53772497b446473c87f9f
title: Timing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-timing.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-timing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69071530fc07ad1012dd53cec2fd899836656961cdca3dc7629c67715312df7
products:
  - Life Sciences
---

# Timing

The `Timing` FHIR resource maps to the `ActivityTiming​` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Timing](https://www.hl7.org/fhir/datatypes.html#Timing) map to the fields in Salesforce.

|Timing Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------|----------------|----|:--------------------:|-----|
|`event`|`Event.​Activity​Date`|Object|0.M|`timing.event` is stored in `Event.​Activity​Date`. This event record then references the ActivityTiming record using its `WhatId` field.|
|`repeat​.bounds​.bounds​Duration`|`Activity​Timing​.Period​Length`|Int|0.1|Because Salesforce doesn’t support a native duration data type, `repeat​.bounds​.bounds​Duration` is flattened to a set of length and unit fields.|
|`repeat​.bounds​.bounds​Duration`|`Activity​Timing​.Period​Length​UnitId`|Lookup: UnitOf​Measure|0.1|Because Salesforce doesn’t support a native duration data type, `repeat​.bounds​.bounds​Duration` is flattened to a set of length and unit fields.|
|`repeat​.bounds​.bounds​Range`|`Activity​Timing​.Period​Length​Lower​Limit`|Double|0.1|Because Salesforce doesn’t support a native duration data type, `repeat​.bounds​.bounds​Range` is flattened to a set of lower limit, upper limit, and unit fields.|
|`repeat​.bounds​.bounds​Range`|`Activity​Timing​.Period​Length​Upper​Limit`|Double|0.1|Because Salesforce doesn’t support a native duration data type, `repeat​.bounds​.bounds​Range` is flattened to a set of lower limit, upper limit, and unit fields.|
|`repeat​.bounds​.bounds​Range`|`Activity​Timing​.Period​Length​UnitId`|Lookup: UnitOf​Measure|0.1|Because Salesforce doesn’t support a native duration data type, `repeat​.bounds​.bounds​Range` is flattened to a set of lower limit, upper limit, and unit fields.|
|`repeat​.bounds​.bounds​Period`|`Activity​Timing​.Period​Start​Date​Time`|DateTime|0.1|Because Salesforce doesn’t support a native period data type, `repeat​.bounds​.bounds​Period` is flattened to a set of start and end date fields.|
|`repeat​.bounds​.bounds​Period`|`Activity​Timing​.Period​End​Date​Time`|DateTime|0.1|Because Salesforce doesn’t support a native period data type, `repeat​.bounds​.bounds​Period` is flattened to a set of start and end date fields.|
|`repeat​.count`|`Activity​Timing​.Count​In​Period`|Int|0.1|N/A|
|`repeat​.count​Max`|`Activity​Timing​.Max​Count​In​Period`|Int|0.1|N/A|
|`repeat​.duration`|`Activity​Timing​.Activity​Duration`|Double|0.1|N/A|
|`repeat​.duration​Max`|`Activity​Timing​.Max​Activity​Duration`|Double|0.1|N/A|
|`repeat​.duration​Unit`|`Activity​Timing​.Activity​Duration​UnitId`|Lookup: UnitOf​Measure|0.1|N/A|
|`repeat​.frequency`|`Activity​Timing​.Activity​Count​Per​Repetition`|Double|0.1|N/A|
|`repeat​.frequency​Max`|`Activity​Timing​.Max​Activity​Count​Per​Repetition`|Int|0.1|N/A|
|`repeat​.period`|`Activity​Timing​.Repetition​Cycle​Length`|Double|0.1|N/A|
|`repeat​.period​Max`|`Activity​Timing​.Max​Repetition​Cycle​Length`|Double|0.1|N/A|
|`repeat​.period​Unit`|`Activity​Timing​.Repetition​Cycle​​UnitId`|Lookup: UnitOf​Measure|0.1|N/A|
|`repeat​.dayOf​Week`|`Activity​Timing​.Weekly​Activity​​TimeId`|Lookup: Operating​Hours|0.M|While FHIR defines `repeat​.dayOf​Week` as a code value, the Salesforce implementation uses a reference to OperatingHours. A record in OperatingHours can have multiple values for days in a week and time.|
|`repeat​.timeOf​Day`|`Activity​Timing​.Weekly​Activity​​TimeId`|Lookup: Operating​Hours|0.M|N/A|
|`repeat​.when`|`Activity​Timing​.​Activity​​Time`|Picklist|0.1|While FHIR defines `repeat​.when` as a zero-to-many code, the Salesforce implementation is a zero-to-one picklist.|
|`repeat​.offset`|`Activity​Timing​.​Activity​​Time​Offset`|Int|0.1|N/A|
|`code`|`Activity​Timing​.Timing​CodeId`|Lookup: CodeSet​Bundle|0.1| |

