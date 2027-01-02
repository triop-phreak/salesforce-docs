---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4463398fc48bffa6bd046dbe99df3852d766a45804f62554efa8ee967e6f5309
title: Loyalty Program Member Promotion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrammemberpromotiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberpromotiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05ae16a5ea76e15ae75ba0b1733daaa541fb4a8b877201a13b9531051c7d8396
products:
  - Data 360
---
# Loyalty Program Member Promotion DMO

Represents details about a promotion availed by a loyalty program member. For example Double Points on Outdoor purchases this Fall; Back to Store in 2021 - win 1000 bonus points for 3 visits

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramMemberPromotion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CumulativeUsageCompleted](#cumulativeusagecompleted)
- [CumulativeUsageCompletePercent](#cumulativeusagecompletepercent)
- [CumulativeUsageTargetNumber](#cumulativeusagetargetnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsEnrollmentActive](#isenrollmentactive)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [KQ_PromotionId](#kq_promotionid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [Name](#name)
- [PromotionId](#promotionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CumulativeUsageCompleted

- **Field API Name:** `ssot__CumulativeUsageCompleted__c`
- **Data Type:** DOUBLE
- **Description:** The loyalty program member's promotion usage expressed as a number.

### CumulativeUsageCompletePercent

- **Field API Name:** `ssot__CumulativeUsageCompletePercent__c`
- **Data Type:** DOUBLE
- **Description:** The loyalty program member's promotion usage expressed as a percentage.

### CumulativeUsageTargetNumber

- **Field API Name:** `ssot__CumulativeUsageTargetNumber__c`
- **Data Type:** DOUBLE
- **Description:** Promotion usage goal for the member.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramMemberPromotion record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsEnrollmentActive

- **Field API Name:** `ssot__IsEnrollmentActive__c`
- **Data Type:** TEXT
- **Description:** True if the loyalty program member is enrolled in the Promotion.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyProgramMemberId

- **Field API Name:** `ssot__LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** A person who has joined a Loyalty Program.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Program Member Promotion.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** Any type of marketing communication used to inform or persuade target audiences of the relative merits of a product, service, brand or issue.
