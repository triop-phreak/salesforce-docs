---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a61d0eb33538e461494fb346281c2a9378b5679cb8c0142cd3d10993b87ba838
title: Loyalty Program Member Promotion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-loyalty-program-member-promotion-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-loyalty-program-member-promotion-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb3348916689984ab86341997b0ed63ccd0c13c93e568b8fde2a6b7ac0d17b5b
products:
  - Data 360
---
# Loyalty Program Member Promotion DMO

The Loyalty Program Member Promotion DMO represents a promotion that's available to a loyalty program member. For example, a loyalty program allows double points on outdoor furniture purchases.

## Object API Name

`ssot__LoyaltyProgramMemberPromotion__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Loyalty Program Member Promotion ID (`ssot__Id__c`)

## Relationships

| Object                           | Field                  | Cardinality      | Related Object         | Related Field             |
| -------------------------------- | ---------------------- | ---------------- | ---------------------- | ------------------------- |
| Loyalty Program Member Promotion | Promotion              | Many To One: N:1 | Promotion              | Promotion ID              |
| Loyalty Program Member Promotion | Loyalty Program Member | Many To One: N:1 | Loyalty Program Member | Loyalty Program Member ID |

## All Fields

| Field Name                          | Field API Name                            | Description                                                                                                                                                        | Data Type |
| ----------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| Created Date                        | `ssot__CreatedDate__c`                    | The date the record was created.                                                                                                                                   | dateTime  |
| Cumulative Usage Complete Percent   | `ssot__CumulativeUsageCompletePercent__c` | The loyalty program member’s promotion usage, expressed as a percentage.                                                                                           | number    |
| Cumulative Usage Completed          | `ssot__CumulativeUsageCompleted__c`       | The loyalty program member’s promotion usage, expressed as a number.                                                                                               | number    |
| Cumulative Usage Target             | `ssot__CumulativeUsageTargetNumber__c`    | The loyalty program member’s goal for the use of the promotion.                                                                                                    | number    |
| Data Source                         | `ssot__DataSourceId__c`                   | A reference ID to the logical name for a system that is the source of records identified by an external record ID.                                                 | text      |
| Data Source Object                  | `ssot__DataSourceObjectId__c`             | A reference ID for the logical name of the object where the record originated, for example a cloud storage file or another connector’s external object.            | text      |
| External Record ID                  | `ssot__ExternalRecordId__c`               | A reference ID to an external data source system.                                                                                                                  | text      |
| External Source ID                  | `ssot__ExternalSourceId__c`               | A reference ID to system that External Record Id was assigned.                                                                                                     | text      |
| Internal Organization               | `ssot__InternalOrganizationId__c`         | A reference ID to a business unit or other internal organization that owns a business account.                                                                     | text      |
| Is Enrollment Active                | `ssot__IsEnrollmentActive__c`             | An indicator that determines if the loyalty program member is enrolled in the promotion. For example, True indicates that the member is enrolled in the promotion. | text      |
| Last Modified Date                  | `ssot__LastModifiedDate__c`               | The date when the user last modified the record.                                                                                                                   | dateTime  |
| Loyalty Program Member              | `ssot__LoyaltyProgramMemberId__c`         | The name of the loyalty program member that’s associated with the loyalty badge.                                                                                   | text      |
| Loyalty Program Member Promotion Id | `ssot__Id__c`                             | A unique ID that is used as the primary key for the Loyalty Program Member Promotion DMO.                                                                          | text      |
| Name                                | `ssot__Name__c`                           | The name of a loyalty program member promotion.                                                                                                                    | text      |
| Promotion                           | `ssot__PromotionId__c`                    | A reference ID to the promotion associated with the loyalty program member promotion.                                                                              | text      |
