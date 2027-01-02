---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d2e3e2ab5d2cfd7f0e9aa18f59008067e09cbca2910ccc458c9f10648bd8579
title: EpisodeOfCare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-episodeofcare.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-episodeofcare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccf0b4bc1be13b69813718fe818a684974d990d3add6d0993d4f4ece65dfd550
products:
  - Life Sciences
---

# EpisodeOfCare

The `episodeOfCare` FHIR resource maps to the `Care​Episode​` and `Care​EpisodeDetail​` objects in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [episodeOfCare](http://hl7.org/fhir/R4/episodeofcare.html#resource) map to the fields in Salesforce.

|Goal Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0​.M|The identifier information for an episode of care is represented as `Identifier` records that reference the `Care​Episode` record using their `Identifier​.Parent​RecordId` field​.|
|`status`|`Care​Episode​.Status`|Picklist|1.1|While FHIR defines this field as a code value, the Salesforce implementation is a picklist.|
|`status​History`|N/A|N/A|N/A|Not supported|
|`type`|`Care​Episode​.Type`|Multi-Select Picklist|0.M|While FHIR defines this field as a codeable concept, the Salesforce implementation is a multi-select picklist.|
|`diagnosis​.condition`|`Care​Episode​Detail​.Detail​Type`|Picklist|0.M|Select Diagnosis as the picklist value in detailType.|
|`diagnosis​.condition`|`Care​Episode​Detail​.Detail​RecordId`|Lookup: `Health​Condition`|0.M|Select Diagnosis as the picklist value in detailType.|
|`diagnosis​.role`|`Care​Episode​Detail​.RoleCodeId`|Lookup: `CodeSet​Bundle, Code​Set`|0.1|N/A|
|`diagnosis​.rank`|`Care​Episode​Detail​.Rank`|Number|0.1|N/A|
|`patient`|`Care​Episode​.PatientId`|Master-Detail: `Account`|1.1|N/A|
|managing​Organization|`Care​Episode​.Responsible​Organization​Id`|Lookup: `Account, Healthcare​Provider`|0.1|N/A|
|`period`|`Care​Episode​.Start​Date​Time`|DateTime|0.1|The Salesforce implementation implements the Period data type as a pair of DateTime fields.|
|`period`|`Care​Episode​.End​End​Date​Time`|DateTime|0.1|The Salesforce implementation implements the Period data type as a pair of DateTime fields.|
|`referral​Request`|`Care​Episode​Detail​.Detail​Type`|Picklist|0.1|Select Referral Request as the picklist value in detailType.|
|`referral​Request`|`Care​Episode​Detail​.Detail​RecordId`|Lookup: `Clinical​Service​Request`|0.1|Select Clinical​Service​Request as the domain set for Reference​RecordId.|
|`care​Manager`|`Care​Episode​.Care​Coordinator​Id`|Lookup: `Healthcare​Provider, Healthcare​Practitioner​Facility`|0.1|N/A|
|team|N/A|N/A|N/A|Not supported|
|account|N/A|N/A|N/A|Not supported|

