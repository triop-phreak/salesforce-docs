---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fc041f9edca1a5a3a904ac989a764d700eb42d35e95aa1186eb00e30c96aaf9
title: OBX - Observation Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-obx.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-obx.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67cd43e7c171409de3adc3311efecb7a70c9c2f326ed20172a8aec9c4c049afa
products:
  - Life Sciences
---

# OBX - Observation Segment

The Observation Segment (OBX) HL7 segment maps to the `CareObservation` object in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for OBX map to fields in Salesforce standard objects.

**note:** Only the Segments supported by Salesforce are mentioned below.

|OBX|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|OBX.2 - Value Type|`CareObservation.ObservedValueType`|Picklist|N/A|
|OBX.3 - Observation Identifier|`Care​Observation​.CodeId`|Lookup: CodeSetBundle|N/A|
|OBX.3 - Observation Identifier|`Care​Observation​Component​.​Component​Type​CodeId`|Lookup: CodeSetBundle|N/A|
|OBX.5 - Observation Value|<ul><li>`Care​Observation​.​Observed​Value​​Numerator`</li><li>`Care​Observation​.​Observed​Value​​Denominator`</li><li>`Care​Observation​.​Observed​Value​​CodeId`</li><li>`Care​Observation​.​Observed​Value​​Text`</li><li>`Care​Observation​.​Is​Observed`</li><li>`Care​Observation​.​Observation​Start​Time`</li><li>`Care​Observation​.​Observation​End​Time`</li><li>`Care​ObservationComponent​.​Observed​Value​​Numerator`</li><li>`Care​Observation​Component.​Observed​Value​​Denominator`</li><li>`Care​ObservationComponent​.​Observed​Value​​CodeId`</li><li>`Care​ObservationComponent​.​Observed​Value​​Text`</li><li>`Care​ObservationComponent​.​Is​Observed`</li><li>`Care​Observation​Component.​Observation​Start​Time`</li><li>`Care​ObservationComponent​.​Observation​End​Time`</li><li>`Attachment​.​ContentType`</li><li>`Attachment​.​Body`</li><li>`Patient​Medical​​Procedure​.ReportId`</li></ul>|Multiple Data types; Refer Object reference documentation|N/A|
|OBX.6 - Units|<ul><li>`Care​Observation​.​Observed​Value​​UnitId`</li><li>`Care​Observation​Component​.​Observed​Value​​UnitId`</li></ul>|Lookup: UnitOfMeasure|N/A|
|OBX.7 - Reference Range|<ul><li>`Care​Observation​​.Lower​Baseline​Value​`</li><li>`Care​Observation​​.Upper​Baseline​Value​`</li><li>`Care​Observation​Component​.Lower​Baseline​Value​`</li><li>`Care​Observation​Component​.Upper​Baseline​Value​`</li></ul>|Double|N/A|
|OBX.8 - Abnormal Flags|<ul><li>`Care​Observation​.​Value​Interpretation`</li><li>`Care​Observation​Component​.​Value​Interpretation`</li></ul>|Lookup: CodeSetBundle|N/A|
|OBX.11 - Observation Result Status|`CareObservation.ObservationStatus`|Picklist|N/A|
|OBX.14 - Date/Time of the Observation|`CareObservation.IssuedDateTime`|DateTime|N/A|
|OBX.16 - Responsible Observer|`CareObservation.ObserverId`|Lookup: HealthcareProvider, Account|N/A|
|OBX.16 - Responsible Observer|`CarePerformer`|Object|The performer information for a ​Procedure is represented as Care​Performer records that reference the Patient​Medical​​Procedure record using their `Care​Performer​.Parent​RecordId` field​.|
|OBX.17 - Observation Method|`CareObservation.MethodId`|Lookup: CodeSetBundle|N/A|

