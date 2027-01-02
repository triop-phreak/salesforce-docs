---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e91d4fe7c1fb1e7eae135f5b6efe3e72f52fb87b2f466ffde166d51ec413924a
title: Sales Methodology Def Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesmethodologydefitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesmethodologydefitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26c44d9f9408f9ea43effd20edac20bc9c70826c0edced6ac7dec30eb831079b
products:
  - Data 360
---
# Sales Methodology Def Item DMO

Each row defines a specific, configurable component or step within a structured sales methodology, such as Discovery or Qualification. These items guide sales representatives through a consistent selling process.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SalesMethodologyDefItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesMethodologyDefId** has a FOREIGNKEY relationship with the [Sales Methodology Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesmethodologydefinitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
- [Id](#id)
- [InputTypeText](#inputtypetext)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_SalesMethodologyDefId](#kq_salesmethodologydefid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MaxValueNumber](#maxvaluenumber)
- [PicklistTypeText](#picklisttypetext)
- [SalesMethodologyDefId](#salesmethodologydefid)
- [ShortHandText](#shorthandtext)
- [SortOrderNumber](#sortordernumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DescriptionText

- **Field API Name:** `DescriptionText__c`
- **Data Type:** TEXT
- **Description:** Detailed description explaining the purpose and usage of this methodology item. Provides context for users completing the methodology.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the Sales Methodology Definition Item record.

### InputTypeText

- **Field API Name:** `InputTypeText__c`
- **Data Type:** TEXT
- **Description:** The input type for this methodology item. Allowed values: 0 (text), 1 (number), 2 (boolean).

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this methodology definition item is currently active and available for use. When false, the item is hidden from users.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesMethodologyDefId

- **Field API Name:** `KQ_SalesMethodologyDefId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesMethodologyDefId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified.

### MaxValueNumber

- **Field API Name:** `MaxValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum numeric value allowed for this item.

### PicklistTypeText

- **Field API Name:** `PicklistTypeText__c`
- **Data Type:** TEXT
- **Description:** Foreign key to the Shared Picklist Definition entity. It specifies the picklist type when the input type is set to Picklist.

### SalesMethodologyDefId

- **Field API Name:** `SalesMethodologyDefId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Sales Methodology Definition associated with this sales methodology instance. Master-detail relationship linking this methodology item to a specific Sales Methodology Definition.

### ShortHandText

- **Field API Name:** `ShortHandText__c`
- **Data Type:** TEXT
- **Description:** A shorthand designation used for combined display of this item, for example 'M'.

### SortOrderNumber

- **Field API Name:** `SortOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numeric display order of this item within its sales methodology definition.
