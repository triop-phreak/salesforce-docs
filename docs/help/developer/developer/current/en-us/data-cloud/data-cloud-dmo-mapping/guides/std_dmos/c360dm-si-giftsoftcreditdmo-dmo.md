---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a423d5e9ef2b9cb42577f921c19ae931a0358c544ed03e079b690e671a2a5e37
title: Gift Soft Credit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftsoftcreditdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftsoftcreditdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cf2df4a1165770bd070e81526bc7d0360fbb337a40cdb6a381b6d3225fe8ef8
products:
  - Data 360
---
# Gift Soft Credit DMO

## Object Properties

**Object API Name:** `ssot__GiftSoftCredit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RecipientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **GiftTransactionId** has a FOREIGNKEY relationship with the [GiftTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AdvancementType](#advancementtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GenerationalCohort](#generationalcohort)
- [GiftTransactionId](#gifttransactionid)
- [GraduationAchievement](#graduationachievement)
- [GraduationCohort](#graduationcohort)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactId](#kq_contactid)
- [KQ_GiftTransactionId](#kq_gifttransactionid)
- [KQ_Id](#kq_id)
- [KQ_RecipientId](#kq_recipientid)
- [Name](#name)
- [PartialAmount](#partialamount)
- [PartialPercent](#partialpercent)
- [PartyPhilanthropicRsrchPrflId](#partyphilanthropicrsrchprflid)
- [RecipientId](#recipientid)
- [Role](#role)
- [SoftCreditAmount](#softcreditamount)
- [SoftCreditSource](#softcreditsource)

### AdvancementType

- **Field API Name:** `ssot__AdvancementType__c`
- **Data Type:** TEXT
- **Description:** The type of advancement that matches the role or relationship of the person with the institution. Example values include Alumni, Student, Parent.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the gift soft credit.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GenerationalCohort

- **Field API Name:** `ssot__GenerationalCohort__c`
- **Data Type:** TEXT
- **Description:** The person's generational cohort, or age group, based on their birth date. Example values include Silent Generation (1928-1945), Baby Boomers (1946-1964), Generation X (1965-1980).

### GiftTransactionId

- **Field API Name:** `ssot__GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** The gift transaction associated with this soft credit.

### GraduationAchievement

- **Field API Name:** `ssot__GraduationAchievement__c`
- **Data Type:** TEXT
- **Description:** The achievement that represents the graduation status of the alumni user. Example values include Secondary Diploma, Associate Degree, Undergraduate Degree.

### GraduationCohort

- **Field API Name:** `ssot__GraduationCohort__c`
- **Data Type:** TEXT
- **Description:** The cohort a person belongs to based on their advancement graduation date. Example values include 0-5 Years Since Graduation, 6-10 Years Since Graduation, 11-20 Years Since Graduation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftSoftCredit record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_GiftTransactionId

- **Field API Name:** `KQ_GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftTransactionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecipientId

- **Field API Name:** `KQ_RecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecipientId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The unique, auto-numbered name of the gift soft credit.

### PartialAmount

- **Field API Name:** `ssot__PartialAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the soft credit when it isn't the full transaction amount.

### PartialPercent

- **Field API Name:** `ssot__PartialPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the full transaction amount for this soft credit when it isn't the full transaction amount.

### PartyPhilanthropicRsrchPrflId

- **Field API Name:** `ssot__PartyPhilanthropicRsrchPrflId__c`
- **Data Type:** TEXT
- **Description:** The research profile associated with the gift.

### RecipientId

- **Field API Name:** `ssot__RecipientId__c`
- **Data Type:** TEXT
- **Description:** The person account that's associated with the soft credit.

### Role

- **Field API Name:** `ssot__Role__c`
- **Data Type:** TEXT
- **Description:** The soft credit role of the account or contact.

### SoftCreditAmount

- **Field API Name:** `ssot__SoftCreditAmount__c`
- **Data Type:** DOUBLE
- **Description:** The calculated amount of the soft credit.

### SoftCreditSource

- **Field API Name:** `SoftCreditSource__c`
- **Data Type:** TEXT
- **Description:** The origin of the gift soft credit, such as a household relationship.
