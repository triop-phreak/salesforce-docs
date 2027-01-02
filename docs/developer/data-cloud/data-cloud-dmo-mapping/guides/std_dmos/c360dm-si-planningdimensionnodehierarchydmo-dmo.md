---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0283dc5f10db54d3913ecd779834221e206cdcdc25e683eec79a7e18e295a94c
title: Planning Dimension Node Hierarchy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-planningdimensionnodehierarchydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodehierarchydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cce6df09cb211e6d02fb0df6ddb1bb7e571fb5099502a2292d7f8b7508344aa8
products:
  - Data 360
---
# Planning Dimension Node Hierarchy DMO

Each row represents one parent-child link between two planning dimension nodes in a dimension hierarchy, such as an account linked to a parent account or a product linked to a product category. Each row also stores the period during which the link is active, the usage type, and the structure type.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlanningDimensionNodeHierarchy_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentNodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.
- **ChildNodeId** has a FOREIGNKEY relationship with the [Planning Dimension Node DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChildNodeId](#childnodeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChildNodeId](#kq_childnodeid)
- [KQ_Id](#kq_id)
- [KQ_ParentNodeId](#kq_parentnodeid)
- [ParentNodeId](#parentnodeid)
- [StartDate](#startdate)
- [StructureType](#structuretype)
- [UsageType](#usagetype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChildNodeId

- **Field API Name:** `ChildNodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the child planning dimension node in the hierarchy.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Specifies the date on which the parent-child link stops being active.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Identifies the parent-child link between two dimension nodes. This is a composite key that combines the parent node ID and the child node ID.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChildNodeId

- **Field API Name:** `KQ_ChildNodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChildNodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentNodeId

- **Field API Name:** `KQ_ParentNodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentNodeId

### ParentNodeId

- **Field API Name:** `ParentNodeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the parent planning dimension node in the hierarchy.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Specifies the date on which the parent-child link becomes active.

### StructureType

- **Field API Name:** `StructureType__c`
- **Data Type:** TEXT
- **Description:** Specifies the hierarchy structure that the link belongs to, such as Sales or Suppliers for an Account dimension. A dimension can have more than one hierarchy structure.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Specifies the business process that uses the hierarchy, such as Account Planning.
