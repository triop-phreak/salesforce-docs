---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed0f9c8abcaa80981dba121a3df1033d49f52f6177683fc051bcb901acfe1213
title: Benefit Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-benefit-type-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-benefit-type-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6479e20846a9eb8eb08b894d7e0420a5aa4f5dcc22ab0d890fd3df58153dc9e
products:
  - Data 360
---
# Benefit Type DMO

The Benefit Type DMO represents the types of benefits of a loyalty program, such as healthcare, financial, and loyalty.

## Object API Name

`ssot__BenefitType__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Benefit Type ID (`ssot__Id__c`)

## Relationships

There are no relationships related to this DMO.

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Benefit Type ID       | `ssot__Id__c`                     | A unique ID used as primary key for the Benefit Type DMO.                                                                                                             | text      |
| Created Date          | `ssot__CreatedDate__c`            | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID    | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID    | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Last Modified Date    | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Name                  | `ssot__Name__c`                   | The name of the benefit type.                                                                                                                                         | text      |
