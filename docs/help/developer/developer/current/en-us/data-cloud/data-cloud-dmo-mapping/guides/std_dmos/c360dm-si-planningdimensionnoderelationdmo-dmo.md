---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff6084936beb3aa7ffdfd5c7c91e9c8ab64f5ee5ae37f3afbde3895f594adcb3
title: Planning Dimension Node Relation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-planningdimensionnoderelationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnoderelationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22600098617b31c849169c4b70ae289f5c8ea93208895ee0368f2db9c12bf58b
products:
  - Data 360
---
# Planning Dimension Node Relation DMO

Each row represents one relationship between a planning dimension node of one dimension type and a node of another dimension type, such as an account linked to a product. Each row also stores the period during which the relationship is active.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlanningDimensionNodeRelation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DimensionNodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **RelatedDimensionNodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DimensionNodeId](#dimensionnodeid)
- [DimensionType](#dimensiontype)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DimensionNodeId](#kq_dimensionnodeid)
- [KQ_Id](#kq_id)
- [KQ_RelatedDimensionNodeId](#kq_relateddimensionnodeid)
- [RelatedDimensionNodeId](#relateddimensionnodeid)
- [RelatedDimensionType](#relateddimensiontype)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DimensionNodeId

- **Field API Name:** `DimensionNodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the first planning dimension node in the relationship.

### DimensionType

- **Field API Name:** `DimensionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the first dimension node, such as Account.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Specifies the date on which the relationship stops being active.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Identifies the relationship between two dimension nodes. This is a composite key that combines the dimension node ID and the related dimension node ID.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DimensionNodeId

- **Field API Name:** `KQ_DimensionNodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DimensionNodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedDimensionNodeId

- **Field API Name:** `KQ_RelatedDimensionNodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedDimensionNodeId

### RelatedDimensionNodeId

- **Field API Name:** `RelatedDimensionNodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the second planning dimension node in the relationship.

### RelatedDimensionType

- **Field API Name:** `RelatedDimensionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the second dimension node, such as Product.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Specifies the date on which the relationship becomes active.
