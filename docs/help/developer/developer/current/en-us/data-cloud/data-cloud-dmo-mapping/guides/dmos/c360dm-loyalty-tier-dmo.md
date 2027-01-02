---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3806ef4cb89aba92e38c29d0fb006df40f877dacaa51fb6338acfad5e9548692
title: Loyalty Tier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-loyalty-tier-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-loyalty-tier-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e164835111564e8e398de7a30f264683a3c2d711ce75d0073aef65d5f1aa6d5b
products:
  - Data 360
---
# Loyalty Tier DMO

The Loyalty Tier DMO represents a level in a loyalty program, where members receive better benefits as they move up the hierarchy.

## Object API Name

`ssot__LoyaltyTier__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Loyalty Tier ID (`ssot__Id__c`)

## Relationships

| Object               | Field              | Cardinality | Related Object     | Related Field         |
| -------------------- | ------------------ | ----------- | ------------------ | --------------------- |
| Loyalty Member Tier  | Loyalty Tier       |             | Loyalty Tier       | Loyalty Tier ID       |
| Loyalty Tier         | Loyalty Tier Group |             | Loyalty Tier Group | Loyalty Tier Group ID |
| Loyalty Tier Benefit | Loyalty Program    |             | Loyalty Tier       | Loyalty Tier ID       |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date          | `ssot__CreatedDate__c`            | The date when the record was created.                                                                                                                                 | dateTime  |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Description           | `ssot__Description__c`            | The description of the loyalty program tier.                                                                                                                          | text      |
| External Record ID    | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                     | text      |
| External Source ID    | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to business unit or other internal organization that owns business account.                                                                            | text      |
| Last Modified Date    | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Loyalty Tier Group    | `ssot__LoyaltyTierGroupId__c`     | A reference ID to the loyalty tier group, for example silver or gold.                                                                                                 | text      |
| Loyalty Tier ID       | `ssot__Id__c`                     | A unique ID used as primary key for the Loyalty Tier DMO.                                                                                                             | text      |
| Name                  | `ssot__Name__c`                   | The name of the loyalty tier.                                                                                                                                         | text      |
| Sequence Number       | `ssot__SequenceNumber__c`         | The sequence number of the loyalty tier.                                                                                                                              | number    |
