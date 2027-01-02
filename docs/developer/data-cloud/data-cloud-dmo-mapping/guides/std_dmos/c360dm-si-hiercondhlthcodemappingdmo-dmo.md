---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d682a5ab7992ede2d37e0439a73b41cd907cd2f180b6b152b3cd1bcb0b922fad
title: Hier Cond Hlth Code Mapping DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hiercondhlthcodemappingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hiercondhlthcodemappingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8805814ace340a8c90bb731ecd29296bed4753252ad979846201f46ee4ea150f
products:
  - Data 360
---
# Hier Cond Hlth Code Mapping DMO

Maps health condition codes to Hierarchical Condition Category (HCC) codes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HierCondHlthCodeMapping_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HierarchicalCondCategoryCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ConditionCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ConditionCodeSetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ConditionCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConditionCodeSetBundleId](#conditioncodesetbundleid)
- [ConditionCodeSetId](#conditioncodesetid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndYear](#effectiveendyear)
- [EffectiveStartYear](#effectivestartyear)
- [HierarchicalCondCategoryCodeId](#hierarchicalcondcategorycodeid)
- [HierCondHlthCodeKeyText](#hiercondhlthcodekeytext)
- [HierCondHlthCodeMapName](#hiercondhlthcodemapname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_ConditionCodeSetBundleId](#kq_conditioncodesetbundleid)
- [KQ_ConditionCodeSetId](#kq_conditioncodesetid)
- [KQ_HierarchicalCondCategoryCodeId](#kq_hierarchicalcondcategorycodeid)
- [KQ_Id](#kq_id)
- [PublishedYear](#publishedyear)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConditionCodeSetBundleId

- **Field API Name:** `ConditionCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** The health condition code that's mapped to a Hierarchical Condition Category (HCC) code. This field is a polymorphic relationship field.

### ConditionCodeSetId

- **Field API Name:** `ConditionCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The health condition code that's mapped to a Hierarchical Condition Category (HCC) code. This field is a polymorphic relationship field.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndYear

- **Field API Name:** `EffectiveEndYear__c`
- **Data Type:** DOUBLE
- **Description:** The year till when the mapping is valid.

### EffectiveStartYear

- **Field API Name:** `EffectiveStartYear__c`
- **Data Type:** DOUBLE
- **Description:** The year from when the mapping is valid.

### HierarchicalCondCategoryCodeId

- **Field API Name:** `HierarchicalCondCategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** The HCC code that a health condition code is mapped to. This field is a relationship field.

### HierCondHlthCodeKeyText

- **Field API Name:** `HierCondHlthCodeKeyText__c`
- **Data Type:** TEXT
- **Description:** For internal use only. This field is a calculated field.

### HierCondHlthCodeMapName

- **Field API Name:** `HierCondHlthCodeMapName__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the specified health condition and HCC code mapping is active. The default value is false.

### KQ_ConditionCodeSetBundleId

- **Field API Name:** `KQ_ConditionCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConditionCodeSetBundleId

### KQ_ConditionCodeSetId

- **Field API Name:** `KQ_ConditionCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConditionCodeSetId

### KQ_HierarchicalCondCategoryCodeId

- **Field API Name:** `KQ_HierarchicalCondCategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HierarchicalCondCategoryCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PublishedYear

- **Field API Name:** `PublishedYear__c`
- **Data Type:** DOUBLE
- **Description:** The year when the specified mapping was published.
