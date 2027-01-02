---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 786080271b6c40e8200ef5790249b7ca42ddc1b99b65b5bdb9a6ae0dd811c21a
title: PractitionerRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-practitionerrole.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-practitionerrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa4ef84dac1593f83071a1d4c4370fd3fbd7c40b77ad17737678a5c55c8ea90a
products:
  - Life Sciences
---

# PractitionerRole

The `practitionerRole` FHIR resource maps to the `HealthcarePractitionerFacility` and `CareProviderFacilitySpecialty` objects in Salesforce​.

The `practitionerRole` resource in FHIR is represented as a combination of `HealthcarePractitionerFacility` and `CareProviderFacilitySpecialty` records, where the `HealthcarePractitionerFacility` record is the base. The `CareProviderFacilitySpecialty` record is associated to the `HealthcarePractitionerFacility` record by referencing the `HealthcarePractitionerFacility` record using the `PractitionerFacilityId` field on `CareProviderFacilitySpecialty`.

## FHIR V4​.0 - Clinical ​Data Model Mapping

Here’s how the fields defined by FHIR for [PractitionerRole](https://www.hl7.org/fhir/practitionerrole.html) map to the fields in Salesforce​.

|Practitioner Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0​.M|The identifier information for a practitioner​Role is represented as `Identifier` records that reference the Healthcare​Practitioner​Facility record using their `Identifier​.Parent​RecordId` field​.|
|`active`|`Healthcare​Practitioner​Facility​.IsActive`|Boolean|0​.1|N/A|
|`period`|`Healthcare​Practitioner​Facility​.Effective​From`|Date|0​.1|Because Salesforce doesn’t support a native period data type, the `practitioner​Role​​.period` FHIR resource is flattened to a set of from and to dates​.|
|`period`|`Healthcare​Practitioner​Facility​.Effective​To`|Date|0​.1|Because Salesforce doesn’t support a native period data type, the `practitioner​Role​​.period` FHIR resource is flattened to a set of from and to dates​.|
|`practitioner`|`Healthcare​Practitioner​Facility​.Healthcare​Provider​Id`|Lookup: `Healthcare​Provider`|0​.1|N/A|
|`organization`|`Healthcare​Practitioner​Facility​.Account​​Id`|Lookup: `Account`|0​.1|N/A|
|`code`|`CareProvider​Facility​Specialty​.Specialty​Role`|Picklist|0​.M|While FHIR defines `practitioner​Role​.code` as a code set bundle, its Salesforce implementation is a picklist​.<br/> Zero-to-many values can be associated by creating multiple `CareProvider​Facility​Specialty​` records that reference a `Healthcare​Practitioner​Facility​` record. However, a single `CareProvider​Facility​Specialty​` record can have only one combination of role and specialty.|
|`specialty`|`CareProvider​Facility​Specialty​.Specialty​Id`|Lookup: `CareSpecialty`|0​.M|While FHIR defines `practitioner​Role​.code` as a code set bundle, its Salesforce implementation is a `CareSpecialty` reference​.<br/> Zero-to-many values can be associated by creating multiple `CareProvider​Facility​Specialty​` records that reference a `Healthcare​Practitioner​Facility​` record. However, a single `CareProvider​Facility​Specialty​` record can have only one combination of role and specialty.|
|`location`|`Healthcare​Practitioner​Facility​.Healthcare​Facility​Id`|Lookup: `Healthcare​Facility`|0​.1|The Salesforce implementation supports only one `practitioner​Role​.location` reference for each practitioner role.|
|`healthcare​Service`|N/A|N/A|N/A|Not supported|
|`telecom`|N/A|N/A|N/A|Not supported|
|`availableTime`|`Healthcare​Practitioner​Facility​.Operating​HoursId`|`Operating​Hours`|0.M|Even though only one `Operating​Hours` record can be referenced from a `Healthcare​Practitioner​Facility` record, multiple time slots can be added to that `Operating​Hours` record. As such, zero-to-many available time values can be added to a single `Healthcare​Practitioner​Facility` record through a single `Operating​Hours` reference.|
|`not​Available`|N/A|N/A|N/A|Not supported|
|`availability​Exceptions`|`Healthcare​Practitioner​Facility​.Avialability​Exceptions`|String|0​.1|N/A|
|`endPoint`|N/A|N/A|N/A|Not supported|

## Sample Record Diagram

Here's a diagram that shows an example of how this resource is represented in Salesforce.

![A diagram that shows how Carol Peterson's practice at Goodly Healthification is represented in Salesforce.](https://developer.salesforce.com/media/shared/srd_hc_practitionerrole.png)

