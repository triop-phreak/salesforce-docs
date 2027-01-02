---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f0c4c7e263ddd23718565f429263b90da5dec5fe7beb2eea1245ceaaccd1980
title: Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-categorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-categorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f04f6550b78330c5a7510ce80c9a2303d7e727ca118d089e5571908c0cd332f1
products:
  - Data 360
---
# Category DMO

## Object Properties

**Object API Name:** `ssot__Category__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentCategoryId** has a FOREIGNKEY relationship with the [Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-categorydmo-dmo.md) `Id` field.


## Fields

- [CategoryStatus](#categorystatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsKnowledgeCategory](#isknowledgecategory)
- [IsRootCategory](#isrootcategory)
- [IsTagCategory](#istagcategory)
- [IsTaxonomyCategory](#istaxonomycategory)
- [IsTopicCategory](#istopiccategory)
- [IsUserLabel](#isuserlabel)
- [KQ_Id](#kq_id)
- [KQ_ParentCategoryId](#kq_parentcategoryid)
- [LabelName](#labelname)
- [Name](#name)
- [ParentCategoryId](#parentcategoryid)
- [SortOrderNumber](#sortordernumber)

### CategoryStatus

- **Field API Name:** `ssot__CategoryStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the category status.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsKnowledgeCategory

- **Field API Name:** `ssot__IsKnowledgeCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is knowledge category.

### IsRootCategory

- **Field API Name:** `ssot__IsRootCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is root category.

### IsTagCategory

- **Field API Name:** `ssot__IsTagCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is tag category.

### IsTaxonomyCategory

- **Field API Name:** `ssot__IsTaxonomyCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is taxonomy category.

### IsTopicCategory

- **Field API Name:** `ssot__IsTopicCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is topic category.

### IsUserLabel

- **Field API Name:** `ssot__IsUserLabel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is user label.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentCategoryId

- **Field API Name:** `KQ_ParentCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCategoryId

### LabelName

- **Field API Name:** `ssot__LabelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the label name.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### ParentCategoryId

- **Field API Name:** `ssot__ParentCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SortOrderNumber

- **Field API Name:** `ssot__SortOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the sort order number. Do not include currency symbols or commas.
