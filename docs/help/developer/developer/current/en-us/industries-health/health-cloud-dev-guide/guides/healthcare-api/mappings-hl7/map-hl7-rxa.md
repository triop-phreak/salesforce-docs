---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc2e0ec25b1ddb9aae6888344bf6b6f6d206982de27b54f00e30a27e7f4e076e
title: RXA - Pharmacy Administration Segment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-rxa.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-rxa.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1a80665a362659ead57b234171c668ffb4b54c4f56fc228d97d489beaeceda
products:
  - Life Sciences
---

# RXA - Pharmacy Administration Segment

The Pharmacy Administration Segment (RXA) HL7 segment maps primarily to the `PatientImmunization` and `Medication` objects in Salesforce.

## HL7 V2.3 - Clinical Data Model Mapping

Here’s how the segments defined by HL7 V2.3 for RXA map to fields in Salesforce standard objects.

**note:** Only the segments supported by Salesforce are mentioned below.

|RXA|Salesforce Field|Type|Notes|
|---|----------------|----|-----|
|RXA.3 - Date/Time Start of Administration|`Patient​Immunization​.Vaccination​Date`|DateTime|N/A|
|RXA.5 - Administered Code|<ul><li>`​​Patient​Immunization​.Vaccine​CodeId`</li><li>`​​​Medication​​.​Medication​CodeId`</li></ul>|Lookup: CodeSetBundle|N/A|
|RXA.6 - Administered Amount|`​​​Patient​Immunization​.​Dose`|Double|N/A|
|RXA.7 - Administered Unit|`Patient​Immunization​.​Dose​UnitId`|Lookup:UnitOfMeasure|N/A|
|RXA.8 - Administered Dosage Form|`​​​Medication​​.​Medication​FormId`|Lookup: CodeSetBundle|N/A|
|RXA.10 - Administering Provider|`​​​Care​Performer`|Object|The performer information for an immunization is represented as ​Care​Performer records that reference the Patient​Immunization record using their ​`Care​Performer​.Parent​RecordId` field​.|
|RXA.11 - Administered-at Location|`​​​Patient​Immunization​.FacilityId`|Lookup: Healthcare Facility|N/A|
|RXA.15 - Substance Lot Number|`​​​Patient​Immunization​.Lot​Number`|String|N/A|
|RXA.16 - Substance Expiration Date|`​​​Patient​Immunization​.Expiration​Date`|DateTime|N/A|
|RXA.17 - Substance Manufacturer Name|<ul><li>`​​Patient​Immunization​.Manufacturer`</li><li>`​​​Medication​​.​ManufacturerId`</li></ul>|<ul><li>String</li><li>Lookup: Account</li></ul>|N/A|
|RXA.18 - Substance Refusal Reason|`​​Patient​Immunization​.Status​Reason​​CodeId`|<ul><li>Lookup: CodeSetBundle</li></ul>|N/A|
|RXA.20 - Completion Status|`​​Patient​Immunization​.Status`|Picklist|N/A|

