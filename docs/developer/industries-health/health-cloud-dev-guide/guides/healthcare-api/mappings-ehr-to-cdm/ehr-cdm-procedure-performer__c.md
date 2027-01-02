---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdd2aa69e3c6e563775c8bdb3361db71d446fbfd0db83e57f872c0201fa4b0e1
title: EhrProcedurePerformer__c to CarePerformer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-procedure-performer__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-procedure-performer__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3010ac88127c1ba11ad0e17d751212de54cbe0701880894d3980fc0729d4db40
products:
  - Health
---

# EhrProcedurePerformer__c to CarePerformer

Fields in EhrProcedurePerformer__c map to CarePerformer in the Clinical data model. CarePerformer references PatientMedicalProcedure as its parent.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`EHR​Practitioner​__c`|Practitioner involved in the procedure. Lookup to Practitioner​\_\_c.|`Care​Performer​.PersonId`|N/A|
|`EHR​Procedure​__c`|Procedure performed by the practitioner. Lookup to Procedure​\_\_c.|`Care​Performer​.Parent​RecordId`|N/A|
|`Performer​Role​__c`|Practitioner’s role during the procedure.|`Care​Performer​.RoleId`|N/A|

