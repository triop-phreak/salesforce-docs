---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29253eea4d5a7d1f084a1a796dcc12e72904f37d9363b63fdb521bb7fc38203a
title: Sales Model DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesmodeldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesmodeldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f86db0651ee51bb65a2f01e4a7f43122f808658987d6fa691d79429b89c1fc5
products:
  - Data 360
---
# Sales Model DMO

## Object Properties

**Object API Name:** `ssot__SalesModel__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PricingTermUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_PricingTermUnitOfMeasureId](#kq_pricingtermunitofmeasureid)
- [Name](#name)
- [PricingTerm](#pricingterm)
- [PricingTermUnitOfMeasureId](#pricingtermunitofmeasureid)
- [SalesModelStatus](#salesmodelstatus)
- [SalesModelType](#salesmodeltype)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the sales model.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesModel record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether this record is active or not.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PricingTermUnitOfMeasureId

- **Field API Name:** `KQ_PricingTermUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PricingTermUnitOfMeasureId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The name given to the product selling model. Maximum size is 255 characters.

### PricingTerm

- **Field API Name:** `ssot__PricingTerm__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the duration of the pricing term for a given selling model. Used with PricingTermUnit. For example, if this field’s value is 1 and the PricingTermUnit is Months, the subscription is priced monthly.

### PricingTermUnitOfMeasureId

- **Field API Name:** `ssot__PricingTermUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of time used to define the pricing term. Used with PricingTerm to define the length of the pricing term. For example, if this field is Months and PricingTerm is 1, the subscription is priced monthly. If the selling model is one-time, this field must be null. Possible values are: - Annual—UI label is Years - Months This is a One to One (1:1) relationship field. SalesModels is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### SalesModelStatus

- **Field API Name:** `ssot__SalesModelStatus__c`
- **Data Type:** TEXT
- **Description:** Required. The status of the product selling model. Possible values are: - Active—An active product selling model can’t be deleted, and only the Name and Status fields can be modified. An active product selling model can’t be changed back to draft. - Draft—A draft product selling model can be modified and deleted. - Inactive—An inactive product selling model can’t be deleted, and only the Name and Status fields can be modified. An inactive product selling model can’t be changed back to draft. The default value is Draft. Maximum size is 15 characters.

### SalesModelType

- **Field API Name:** `ssot__SalesModelType__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates whether the product is sold as a one-time sale, an evergreen subscription, or a subscription with a defined term. Possible values are: - Evergreen—A subscription without an end date. An evergreen subscription continues until the customer affirmatively cancels it. - OneTime—A product that isn’t sold as a subscription. - TermDefined—A subscription with a defined end date. The subscription continues for a specified time period. When the term ends, the subscription ends. The default value is OneTime. Maximum size is 15 characters.
