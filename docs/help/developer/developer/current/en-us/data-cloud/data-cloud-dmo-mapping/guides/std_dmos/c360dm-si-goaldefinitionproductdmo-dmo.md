---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b60f1b3437c71025571736c3b62f595eb991b7b1864520804555470bd1a58c6b
title: Goal Definition Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-goaldefinitionproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitionproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d71cf5da3a39dc62471a2207549122c0666e9c4270b48df721ffc0b06548518
products:
  - Data 360
---
# Goal Definition Product DMO

Represents the  association between GoalDefinition(Business Objective) and Product.
For example :In life science A business objective can be created for a newly created drug to be imported in multiple account plan.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GoalDefinitionProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GoalDefinitionId](#goaldefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [KQ_ProductRecordId](#kq_productrecordid)
- [ProductRecordId](#productrecordid)
- [ProductRecordObject](#productrecordobject)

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

### GoalDefinitionId

- **Field API Name:** `GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductRecordId

- **Field API Name:** `KQ_ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductRecordId

### ProductRecordId

- **Field API Name:** `ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductRecordObject

- **Field API Name:** `ProductRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product record object.
