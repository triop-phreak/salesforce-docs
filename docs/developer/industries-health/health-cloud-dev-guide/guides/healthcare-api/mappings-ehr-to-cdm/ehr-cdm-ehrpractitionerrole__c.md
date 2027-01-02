---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e181ff81b8cc633626719d0afeee2723f16570e3c2d7673a886c90eb40578b44
title: EhrPractitionerRole__c to HealthcarePractitionerFacility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrpractitionerrole__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpractitionerrole__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddfe9d215d0744049d6527bd3c471dda6a0ba064df7f7721d69ee1b2d6316a8e
products:
  - Health
---

# EhrPractitionerRole__c to HealthcarePractitionerFacility

Fields in EhrPractitionerRole__c map to HealthcarePractitionerFacility and CareProviderFacilitySpecialty in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`EhrPractitioner__c`|A person who’s involved in the providing of healthcare.|`Healthcare​Practitioner​Facility​.PractitionerId`|This field references the contact record of the practitioner’s person account.|
|`EndDate__c`|The last date when the practitioner is authorized to act as a practitioner in these roles for the organization.|`Healthcare​Practitioner​Facility​.Effective​To`|N/A|
|`IsRestricted__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisibleOnPatientCard__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR practitioner role ID. Limit: 255 characters.|`Identifier`|The identifier information for a practitioner role is represented as `Identifier` records that reference the practitioner’s `Healthcare​Practitioner​Facility` record using their `Identifier​.Parent​RecordId` field​.|
|`RoleCode__c`|The system-defined code that represents the practitioner’s role.|`CareProvider​Facility​Specialty​.Specialty​Role`|The clinical data model implementation is a picklist.|
|`RoleLabel__c`|The human-readable label that represents the practitioner’s role.|N/A|N/A|
|`RoleSystem__c`|The system that defines the practitioner’s role.|N/A|N/A|
|`SourceSystem__c`|The external system of record.|`Healthcare​Practitioner​Facility​.Source​System​`|N/A|
|`SourceSystemId__c`|The ID of the record in the source system.|`Healthcare​Practitioner​Facility​.Source​System​Identifier`|N/A|
|`SourceSystemModified__c`|The date and time when the record was last modified in the source system.|`Healthcare​Practitioner​Facility​.Source​System​Modified`|N/A|
|`Specialty{1-5}Code__c`|The system-defined code that represents a specialty of the practitioner.|`CareProvider​Facility​Specialty​.Specialty​Id`|Zero-to-many values can be associated by creating multiple `CareProvider​Facility​Specialty` ​ records that reference a `Healthcare​Practitioner​Facility` ​record. However, a single `CareProvider​Facility​Specialty` ​ record can have only one combination of role and specialty.|
|`Specialty{1-5}Label__c`|The human-readable label that represents a specialty of the practitioner.|N/A|N/A|
|`Specialty{1-5}System__c`|The system that defines a specialty of the practitioner.|N/A|N/A|
|`StartDate__c`|The first date when the practitioner is authorized to act as a practitioner in these roles for the organization.|`Healthcare​Practitioner​Facility​.Effective​From`|N/A|

