---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45e05b380feb93d2d7304d1554fb895a41f06dbf7e8be7bb80613f5738452178
title: Forecast Item Manager Version Amount DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastitemmanagerversionamountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastitemmanagerversionamountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb5a080557750af96597ba8eb8bbf060f01b587224f69f4e79b71f12994c8880
products:
  - Data 360
---
# Forecast Item Manager Version Amount DMO

## Object Properties

**Object API Name:** `ssot__ForecastItemManagerVersionAmount__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdjustedAmount](#adjustedamount)
- [AdjustedQuantity](#adjustedquantity)
- [AdjustmentNoteText](#adjustmentnotetext)
- [BusinessPeriodId](#businessperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastCustomCategory](#forecastcustomcategory)
- [ForecastType](#forecasttype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAmount](#isamount)
- [IsQuantity](#isquantity)
- [KQ_Id](#kq_id)
- [OwnerId](#ownerid)
- [SalesTerritoryId](#salesterritoryid)

### AdjustedAmount

- **Field API Name:** `ssot__AdjustedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The revenue amount of an individual forecast item after an adjustment.

### AdjustedQuantity

- **Field API Name:** `ssot__AdjustedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity amount of an individual forecast item after an adjustment.

### AdjustmentNoteText

- **Field API Name:** `ssot__AdjustmentNoteText__c`
- **Data Type:** TEXT
- **Description:** A text note providing information about the adjustment. This field doesn’t appear in reports. Maximum size is 255 characters.

### BusinessPeriodId

- **Field API Name:** `ssot__BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** Required. Period ID for the adjustment. This field is a relationship field. Maximum size is 15 characters.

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

### ForecastCustomCategory

- **Field API Name:** `ssot__ForecastCustomCategory__c`
- **Data Type:** TEXT
- **Description:** The ID of the forecasting custom category. This field is a relationship field.

### ForecastType

- **Field API Name:** `ssot__ForecastType__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the related forecasting type. This field is a relationship field. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Forecast Hierarchical Version record and this is a primary Key.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAmount

- **Field API Name:** `ssot__IsAmount__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the adjustment is made in a revenue amount. Either IsAmount or IsQuantity must be true.

### IsQuantity

- **Field API Name:** `ssot__IsQuantity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the adjustment is made in a quantity amount. Either IsQuantity or IsAmount must be true.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the forecast owner. This field is a polymorphic relationship field. Maximum size is 15 characters.

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Reserved for future use. The unique identifier of the related Sales Territory record. Maximum size is 15 characters.
