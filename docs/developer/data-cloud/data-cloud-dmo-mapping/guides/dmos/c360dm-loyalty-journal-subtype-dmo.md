---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4189537e648e5eaa1a9a392c6015d97576c4aa0f8dc96541aebde391bffddcd5
title: Loyalty Journal Subtype DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-loyalty-journal-subtype-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-loyalty-journal-subtype-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca541411e0abcdaf0ab921e1d083786dd9a363e22a9fc854aaed6cc818cab8e1
products:
  - Data 360
---
# Loyalty Journal Subtype DMO

The Loyalty Journal Subtype DMO represents a subtype of a loyalty journal type, such as a watched video or product review.

## Object API Name

`ssot__LoyaltyJournalSubtype__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Loyalty Journal Subtype Id (`ssot__Id__c`)

## Relationships

| Object                      | Field                   | Cardinality      | Related Object          | Related Field              |
| --------------------------- | ----------------------- | ---------------- | ----------------------- | -------------------------- |
| Loyalty Journal Subtype     | Loyalty Journal Type ID | Many To One: N:1 | Loyalty Journal Type    | Loyalty Journal Type ID    |
| Loyalty Transaction Journal | Loyalty Journal Subtype | Many To One: N:1 | Loyalty Journal Subtype | Loyalty Journal Subtype ID |
| Voucher                     | Loyalty Journal Subtype | Many To One: N:1 | Loyalty Journal Subtype | Loyalty Journal Subtype ID |

## All Fields

| Field Name                 | Field API Name                    | Description                                                                                                                                                           | Data Type |
| -------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date               | `ssot__CreatedDate__c`            | The date when the record was created.                                                                                                                                 | dateTime  |
| Data Source                | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object         | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID         | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                     | text      |
| External Source ID         | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization      | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                    | text      |
| Last Modified Date         | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Loyalty Journal Subtype ID | `ssot__Id__c`                     | A unique ID used as primary key for the Loyalty Journal Subtype DMO.                                                                                                  | text      |
| Loyalty Journal Type ID    | `ssot__LoyaltyJournalTypeId__c`   | A reference ID to loyalty program journal type, for example accrual, redemption, and signup.                                                                          | text      |
| Name                       | `ssot__Name__c`                   | Name of loyalty program journal subtype.                                                                                                                              | text      |
