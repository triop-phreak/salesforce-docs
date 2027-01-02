---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e400f856c397711cda5d400ac0433318f126809f4ffaacfab86dbc8ccef272d7
title: Authorization Form DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-authorization-form-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-authorization-form-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdbfead6d958e3d86d0e677ae5ab4728ad1b9d9d4e34f04d6777264211c7ad96
products:
  - Data 360
---
# Authorization Form DMO

The Authorization Form DMO represents a set of terms and conditions, such as a privacy policy, a contract, or consent forms.

## Object API Name

`ssot__AuthorizationForm__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Authorization Form Id (`ssot__Id__c`)

## Relationships

| Object                      | Field                 | Cardinality      | Related Object     | Related Field         |
| --------------------------- | --------------------- | ---------------- | ------------------ | --------------------- |
| Authorization Form Data Use | Authorization Form ID | Many To One: N:1 | Authorization Form | Authorization Form ID |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Authorization Form ID | `ssot__Id__c`                     | A unique ID used as primary key for the Authorization Form DMO.                                                                                                       | text      |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Details URL           | `ssot__DetailsURL__c`             | A URL link with details about terms and conditions.                                                                                                                   | text      |
| Effective From Date   | `ssot__EffectiveFromDate__c`      | The date when consent form is in effect.                                                                                                                              | dateTime  |
| Effective To Date     | `ssot__EffectiveToDate__c`        | The date when consent form is no longer in effect.                                                                                                                    | dateTime  |
| External Record ID    | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID    | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Revision Number       | `ssot__RevisionNumber__c`         | A free text field to store a revision number for consent form, for example "rev1.21".                                                                                 | text      |
| Summary Text          | `ssot__SummaryText__c`            | A summary of consent form content.                                                                                                                                    | text      |
