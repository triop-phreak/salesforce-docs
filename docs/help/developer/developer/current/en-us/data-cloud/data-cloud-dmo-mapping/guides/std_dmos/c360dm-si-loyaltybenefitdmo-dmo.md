---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be4710e6a231ef9340747cf55024474304ed823e7e2bb17fe37762cc94e8472f
title: Loyalty Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltybenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltybenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 436d34bdb0b1f980ede8b208a75ebcdfd32305fb121599d60f16797dcac235ae
products:
  - Data 360
---
# Loyalty Benefit DMO

A perk or betterment that is available to members of a Loyalty Program. Examples could include waived airline baggage fees, complimentary hotel stays, or a rental car upgrade.

## Object Properties

**Object API Name:** `ssot__LoyaltyBenefit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitActionId** has a FOREIGNKEY relationship with the [Benefit Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitactiondmo-dmo.md) `Id` field.
- **LoyaltyBenefitTypeId** has a FOREIGNKEY relationship with the [Loyalty Benefit Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltybenefittypedmo-dmo.md) `Id` field.


## Fields

- [BenefitActionId](#benefitactionid)
- [BenefitStatusId](#benefitstatusid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsBenefitSelectionAllowed](#isbenefitselectionallowed)
- [KQ_BenefitActionId](#kq_benefitactionid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyBenefitTypeId](#kq_loyaltybenefittypeid)
- [LastModifiedDate](#lastmodifieddate)
- [LoayaltyBenefitPriorityNumber](#loayaltybenefitprioritynumber)
- [LoyaltyBenefitTypeId](#loyaltybenefittypeid)
- [LoyaltyBenefitUOM](#loyaltybenefituom)
- [LoyaltyBenefitValueText](#loyaltybenefitvaluetext)
- [Name](#name)

### BenefitActionId

- **Field API Name:** `ssot__BenefitActionId__c`
- **Data Type:** TEXT
- **Description:** Actions such as creating a service entitlement that can be triggered automatically when a loyalty program benefit is assigned to a program member.

### BenefitStatusId

- **Field API Name:** `ssot__BenefitStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyBenefit record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the loyalty benefit is active.

### IsBenefitSelectionAllowed

- **Field API Name:** `ssot__IsBenefitSelectionAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a member is allowed to select the benefit (true) or not (false).

### KQ_BenefitActionId

- **Field API Name:** `KQ_BenefitActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitActionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyBenefitTypeId

- **Field API Name:** `KQ_LoyaltyBenefitTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyBenefitTypeId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoayaltyBenefitPriorityNumber

- **Field API Name:** `ssot__LoayaltyBenefitPriorityNumber__c`
- **Data Type:** TEXT
- **Description:** Priority rating of the loyalty benefit, for example 1 for highest or 2 for 2nd highest.

### LoyaltyBenefitTypeId

- **Field API Name:** `ssot__LoyaltyBenefitTypeId__c`
- **Data Type:** TEXT
- **Description:** Loyalty Benefit Types are used to group the various benefits available within a Loyalty Program. Baggage Benefits can be used to group reduced fees, extra baggage allowances and weight limit benefits.

### LoyaltyBenefitUOM

- **Field API Name:** `ssot__LoyaltyBenefitUOM__c`
- **Data Type:** TEXT
- **Description:** The type of benefit unit within a Loytalty Benefit Type. For example, if Loyalty Benefit Type is Luggage, then Loyalty Benefit UOM can be # of additional free bags.

### LoyaltyBenefitValueText

- **Field API Name:** `ssot__LoyaltyBenefitValueText__c`
- **Data Type:** TEXT
- **Description:** How many units of the benefit. For instance if Loyalty Benefit UOM is # of free bags, then Benefit Value can be 1, 2 or 3.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Benefit.
