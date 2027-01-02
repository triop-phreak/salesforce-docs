---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c4fb6e3e3ac8484faa091fb6b2d8fb0a387fe84483dbb7af8a2096763569348
title: Planning Dimension Node DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-planningdimensionnodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planningdimensionnodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa044f09da1433d437ade632fc06fc7615c7d10023e5c80dbdcd20b539ff45de
products:
  - Data 360
---
# Planning Dimension Node DMO

Each row represents one node in a planning dimension hierarchy, such as an account or a product category. Each row also stores the dimension type, the node type, and the name of the node.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlanningDimensionNode_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DimensionType](#dimensiontype)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [NodeType](#nodetype)
- [PlanningDimensionNodeName](#planningdimensionnodename)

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

### DimensionType

- **Field API Name:** `DimensionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the dimension that the node belongs to, such as Account or Product.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Stores the identifier that the external source system assigns to the node.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Identifies the planning dimension node. This is the Salesforce record ID of the node.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NodeType

- **Field API Name:** `NodeType__c`
- **Data Type:** TEXT
- **Description:** Specifies the hierarchy level of the node within its dimension, such as HQ or Regional for Account, or Category or SKU for Product.

### PlanningDimensionNodeName

- **Field API Name:** `PlanningDimensionNodeName__c`
- **Data Type:** TEXT
- **Description:** Stores the name of the dimension node, such as North America Assembly.
