---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d62a193682639676302e05a08d2a7ff3e1122ab728846beadb3cfa395951b75d
title: Promotion Loyalty Partner Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-promotion-loyalty-partner-product-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-promotion-loyalty-partner-product-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc8b812707f8e40fe2aa58af6caed6c4cb8e16c1e1f560745ab520c30fe7b6b1
products:
  - Data 360
---
# Promotion Loyalty Partner Product DMO

The Promotion Loyalty Partner Product DMO represents the promotion of a product that a partner is co-marketing to loyalty program members.

## Object API Name

`ssot__PromotionLoyaltyPartnerProduct__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Promotion Loyalty Partner Product ID (`ssot__Id__c`)

## Relationships

| Object                            | Field                   | Cardinality      | Related Object          | Related Field              |
| --------------------------------- | ----------------------- | ---------------- | ----------------------- | -------------------------- |
| Promotion Loyalty Partner Product | Promotion               | Many To One: N:1 | Promotion               | Promotion ID               |
| Promotion Loyalty Partner Product | Loyalty Partner Product | Many To One: N:1 | Loyalty Program Partner | Loyalty Program Partner ID |

## All Fields

| Field Name                           | Field API Name                     | Description                                                                                                                                                           | Data Type |
| ------------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date                         | `ssot__CreatedDate__c`             | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source                          | `ssot__DataSourceId__c`            | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object                   | `ssot__DataSourceObjectId__c`      | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID                   | `ssot__ExternalRecordId__c`        | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID                   | `ssot__ExternalSourceId__c`        | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization                | `ssot__InternalOrganizationId__c`  | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Last Modified Date                   | `ssot__LastModifiedDate__c`        | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Loyalty Partner Product              | `ssot__LoyaltyPartnerProductId__c` | A reference ID to product offered by loyalty program partner that's co-marketed with products marketed to loyalty program members.                                    | text      |
| Promotion                            | `ssot__PromotionId__c`             | A reference ID to type of marketing communication used to inform or persuade target audiences of relative merits of product, service, brand, or issue.                | text      |
| Promotion Loyalty Partner Product ID | `ssot__Id__c`                      | A unique ID used as primary key for the Promotion Loyalty Partner Product DMO.                                                                                        | text      |
