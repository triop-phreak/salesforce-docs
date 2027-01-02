---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8641c3557d8a3b82c30b3c870fac6e949d5c5953d1135a00b5263dde29f0ddae
title: Promotion Offer Product Measure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionofferproductmeasuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionofferproductmeasuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2ee0097f16dafc24ea6ca0e8c5835b199dafda75b6912a2c2a07c3567afdc47
products:
  - Data 360
---
# Promotion Offer Product Measure DMO

Each row represents the measure values by product, product category, and business period at the promotion offer level. Analyzes individual promotion offers and their contribution to overall promotion performance. The Measure Definition object defines each measure.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PromotionOfferProductMeasure_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionOfferProductId** has a FOREIGNKEY relationship with the [Promotion Offer Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionofferproductdmo-dmo.md) `Id` field.
- **PromotionOfferId** has a FOREIGNKEY relationship with the [Promotion Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionofferdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.
- **BusinessPeriodId** has a FOREIGNKEY relationship with the [Business Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessperioddmo-dmo.md) `Id` field.
- **MeasureDefinitionId** has a FOREIGNKEY relationship with the [Measure Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-measuredefinitiondmo-dmo.md) `Id` field.


## Fields

- [BusinessPeriodId](#businessperiodid)
- [BusinessYearNbr](#businessyearnbr)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MeasureDefinitionId](#measuredefinitionid)
- [MeasureValueNbr](#measurevaluenbr)
- [ProductCategoryId](#productcategoryid)
- [ProductId](#productid)
- [PromotionOfferId](#promotionofferid)
- [PromotionOfferProductId](#promotionofferproductid)
- [PromotionOfferProductMeasureName](#promotionofferproductmeasurename)

### BusinessPeriodId

- **Field API Name:** `BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** The business period that's associated with the record.

### BusinessYearNbr

- **Field API Name:** `BusinessYearNbr__c`
- **Data Type:** DOUBLE
- **Description:** The year number for the business period.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for a promotion offer product measure record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MeasureDefinitionId

- **Field API Name:** `MeasureDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The planning measure definition identifier that's associated with the record.

### MeasureValueNbr

- **Field API Name:** `MeasureValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The value of the promotion offer product measure.

### ProductCategoryId

- **Field API Name:** `ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** The product category identifier that's associated with the record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product identifier that's associated with the record.

### PromotionOfferId

- **Field API Name:** `PromotionOfferId__c`
- **Data Type:** TEXT
- **Description:** The promotion offer identifier that's associated with the record.

### PromotionOfferProductId

- **Field API Name:** `PromotionOfferProductId__c`
- **Data Type:** TEXT
- **Description:** The promotion offer and product identifier that's associated with the record.

### PromotionOfferProductMeasureName

- **Field API Name:** `PromotionOfferProductMeasureName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.
