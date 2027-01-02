---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d215a8119bda9884e6d47bc1ce76b50148ec76aee2a60e90c23add9e963bd681
title: EhrPractitionerQualification__c to BoardCertification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrpractitionerqualification__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpractitionerqualification__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84d85a74d7dcc90bb8b90011d018797f7b1ff1dacf88eb5176b373e9dbf41da3
products:
  - Health
---

# EhrPractitionerQualification__c to BoardCertification

Fields in EhrPractitionerQualification__c map to Board​Certification​ in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Code__c`|The system-defined code that represents a practitioner qualification.|`Board​Certification​.Certification​Type`|The Clinical data model implementation is a picklist.|
|`CodeLabel__c`|The human-readable label that represents a practitioner qualification.|N/A|N/A|
|`CodeSystem__c`|The system that defines a practitioner qualification.|N/A|N/A|
|`IsRestricted__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`Issuer255__c`|The organization that regulates and issues the qualification. Limit: 255 characters.|`Board​Certification​.Board​​Name`|N/A|
|`Issue__c`|The long text description of the organization that regulates and issues the qualification.|Not supported|N/A|
|`IsVisibleOnPatientCard__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR practitioner qualification ID. Limit: 255 characters.|`Identifier`|Identifier values are recorded using the Identifier object.|
|`PeriodEnd__c`|The last date when a qualification is valid.|`Board​Certification​.Effective​To`|N/A|
|`PeriodStart__c`|The first date when a qualification is valid.|`Board​Certification​.Effective​​From`|N/A|
|`Practitioner__c`|A person who’s involved in the providing of healthcare.|`Board​Certification​.Practitioner​Id`|N/A|
|`SourceSystem__c`|The external system of record.|`Board​Certification​.Source​System​`|N/A|
|`SourceSystemId__c`|The ID of the record in the source system.|`Board​Certification​.Source​System​Identifier`|N/A|
|`SourceSystemModified__c`|The date and time when the record was last modified in the source system.|`Board​Certification​.Source​System​Modified`|N/A|

