---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d65cc074a1183a3d76cac7d20b8b08bd20592749c110183117d7621415476f8
title: Loyalty Tier Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-loyalty-tier-benefit-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-loyalty-tier-benefit-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7477e15cccbd8daa8945fc305e395d7845dc3ef31fe0126dea27521680cf225e
products:
  - Data 360
---
# Loyalty Tier Benefit DMO

The Loyalty Tier Benefit DMO represents a benefit that's available in a specific loyalty member tier.

## Object API Name

`ssot__LoyaltyTierBenefit__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Loyalty Tier Benefit ID (`ssot__Id__c`)

## Relationships

| Object               | Field           | Cardinality      | Related Object  | Related Field      |
| -------------------- | --------------- | ---------------- | --------------- | ------------------ |
| Loyalty Tier Benefit | Loyalty Benefit | Many To One: N:1 | Loyalty Benefit | Loyalty Benefit ID |
| Loyalty Tier Benefit | Loyalty Tier    | Many To One: N:1 | Loyalty Tier    | Loyalty Tier ID    |

## All Fields

| Field Name              | Field API Name                    | Description                                                                                                                                                           | Data Type |
| ----------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date            | `ssot__CreatedDate__c`            | The date when the record was created.                                                                                                                                 | dateTime  |
| Data Source             | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object      | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID      | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                     | text      |
| External Source ID      | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization   | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                    | text      |
| Last Modified Date      | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Loyalty Benefit         | `ssot__LoyaltyBenefitId__c`       | A reference ID to loyalty benefit.                                                                                                                                    | text      |
| Loyalty Tier            | `ssot__LoyaltyTierId__c`          | A reference ID to loyalty tier.                                                                                                                                       | text      |
| Loyalty Tier Benefit ID | `ssot__Id__c`                     | A unique ID used as primary key for the Loyalty Tier Benefit DMO.                                                                                                     | text      |
| Name                    | `ssot__Name__c`                   | The name of the loyalty tier benefit.                                                                                                                                 | text      |
