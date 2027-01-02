---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e147fc6b372b5e92007a1e53f203b354f5d35077d35075ae2149d1108da3a94
title: Benefit Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-benefit-action-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-benefit-action-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cace0f330cdcb97b07dd638fdae73aac13509d965f490c200179c44e66763740
products:
  - Data 360
---
# Benefit Action DMO

The Benefit Action DMO represents actions triggered when a program benefit is assigned to a loyalty program member.

## Object API Name

`ssot__BenefitAction__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Benefit Action ID (`ssot__Id__c`)

## Relationships

| Object          | Field          | Cardinality      | Related Object | Related Field     |
| --------------- | -------------- | ---------------- | -------------- | ----------------- |
| Loyalty Benefit | Benefit Action | Many To One: N:1 | Benefit Action | Benefit Action ID |

## All Fields

| Field Name                    | Field API Name                        | Description                                                                                                                                                           | Data Type |
| ----------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Benefit Action ID             | `ssot__Id__c`                         | A unique ID used as primary key for the Benefit Action DMO.                                                                                                           | text      |
| Benefit Action Process Type   | `ssot__BenefitActionProcessTypeId__c` | A reference ID to the benefit action process type, such as loyalty or rebates.                                                                                        | text      |
| Created Date                  | `ssot__CreatedDate__c`                | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source                   | `ssot__DataSourceId__c`               | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object            | `ssot__DataSourceObjectId__c`         | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Description                   | `ssot__Description__c`                | A description of the benefit action.                                                                                                                                  | text      |
| External Record ID            | `ssot__ExternalRecordId__c`           | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID            | `ssot__ExternalSourceId__c`           | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization         | `ssot__InternalOrganizationId__c`     | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Is Benefit Expiration Allowed | `ssot__IsBenefitExpirationAllowed__c` | An indicator if the benefits expire.                                                                                                                                  | text      |
| Is Benefit Update Allowed     | `ssot__IsBenefitUpdateAllowed__c`     | An indicator if updates can be made to benefits.                                                                                                                      | text      |
| Last Modified Date            | `ssot__LastModifiedDate__c`           | The date when a user last modified the record.                                                                                                                        | dateTime  |
