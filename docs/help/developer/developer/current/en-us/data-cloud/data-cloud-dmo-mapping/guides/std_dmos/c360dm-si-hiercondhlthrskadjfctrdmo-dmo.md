---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a9dfaf89830c2ea2d12e70851bb465bdd80def827c3a58164cfce53be6d8b1b
title: Hier Cond Hlth Rsk Adj Fctr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hiercondhlthrskadjfctrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hiercondhlthrskadjfctrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37726b9465fad1fe7e1f18705726851f31fb7f779867512d2a8f4d1a00a3ceb1
products:
  - Data 360
---
# Hier Cond Hlth Rsk Adj Fctr DMO

Stores risk adjustment factors for Hierarchical Condition Category (HCC) codes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HierCondHlthRskAdjFctr_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HierarchicalCondCategoryCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmnyFullBnftDualDisabledNbr](#cmnyfullbnftdualdisablednbr)
- [CmnyPartialBenefitDualAgedNbr](#cmnypartialbenefitdualagednbr)
- [CmnyPartialBnftDualDsblNbr](#cmnypartialbnftdualdsblnbr)
- [CommunityFullBnftDualAgedNbr](#communityfullbnftdualagednbr)
- [CommunityNonDualAgedNbr](#communitynondualagednbr)
- [CommunityNonDualDisabledNbr](#communitynondualdisablednbr)
- [CommunityNumber](#communitynumber)
- [ConditionCategory](#conditioncategory)
- [ConditionText](#conditiontext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HierarchicalCondCategoryCodeId](#hierarchicalcondcategorycodeid)
- [Id](#id)
- [InstitutionalNumber](#institutionalnumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_HierarchicalCondCategoryCodeId](#kq_hierarchicalcondcategorycodeid)
- [KQ_Id](#kq_id)
- [OverriddenCode](#overriddencode)
- [PublishedYear](#publishedyear)
- [RskAdjFctrName](#rskadjfctrname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmnyFullBnftDualDisabledNbr

- **Field API Name:** `CmnyFullBnftDualDisabledNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has full benefits from both Medicare and Medicaid, and is enrolled in Medicare because of a disability.

### CmnyPartialBenefitDualAgedNbr

- **Field API Name:** `CmnyPartialBenefitDualAgedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has partial benefits from both Medicare and Medicaid, and is enrolled in Medicare because of their age.

### CmnyPartialBnftDualDsblNbr

- **Field API Name:** `CmnyPartialBnftDualDsblNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has partial benefits from both Medicare and Medicaid, and is enrolled in Medicare because of a disability.

### CommunityFullBnftDualAgedNbr

- **Field API Name:** `CommunityFullBnftDualAgedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has full benefits from both Medicare and Medicaid, and is enrolled in Medicare because of their age.

### CommunityNonDualAgedNbr

- **Field API Name:** `CommunityNonDualAgedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, is covered only by Medicare, and is enrolled in Medicare because of their age.

### CommunityNonDualDisabledNbr

- **Field API Name:** `CommunityNonDualDisabledNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, is covered only by Medicare, and is enrolled in Medicare because of a disability.

### CommunityNumber

- **Field API Name:** `CommunityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home.

### ConditionCategory

- **Field API Name:** `ConditionCategory__c`
- **Data Type:** TEXT
- **Description:** Specifies the broader category that the specified condition belongs to. For instance, Respiratory Ailment.

### ConditionText

- **Field API Name:** `ConditionText__c`
- **Data Type:** TEXT
- **Description:** Specifies the condition for which the HCC code is defined.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HierarchicalCondCategoryCodeId

- **Field API Name:** `HierarchicalCondCategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** The record ID of the HCC code. This field is a relationship field.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InstitutionalNumber

- **Field API Name:** `InstitutionalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at a healthcare facility.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the risk adjustment factors defined in the record are active. The default value is false.

### KQ_HierarchicalCondCategoryCodeId

- **Field API Name:** `KQ_HierarchicalCondCategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HierarchicalCondCategoryCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OverriddenCode

- **Field API Name:** `OverriddenCode__c`
- **Data Type:** TEXT
- **Description:** The list of HCC codes overridden by the specified HCC code.

### PublishedYear

- **Field API Name:** `PublishedYear__c`
- **Data Type:** DOUBLE
- **Description:** The year when the specified risk adjustment factors were published.

### RskAdjFctrName

- **Field API Name:** `RskAdjFctrName__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the record.
