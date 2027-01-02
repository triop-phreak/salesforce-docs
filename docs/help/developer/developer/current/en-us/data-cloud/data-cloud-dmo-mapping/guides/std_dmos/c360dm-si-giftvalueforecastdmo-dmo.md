---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6534a556c27749f7342259325d84e3a421d4e08c52378895c97e24dddfafecc
title: Gift Value Forecast DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftvalueforecastdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftvalueforecastdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9924615780236a91402aa71be3d490e378e05682a9185fecf61e1fcde106666e
products:
  - Data 360
---
# Gift Value Forecast DMO

The monetary value of the gift over time.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GiftValueForecast_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GiftId** has a FOREIGNKEY relationship with the [Planned Gift DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-plannedgiftdmo-dmo.md) `Id` field.


## Fields

- [ActuarialFactorNumber](#actuarialfactornumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentValueAmt](#currentvalueamt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GiftId](#giftid)
- [GiftObject](#giftobject)
- [GiftValueForecastName](#giftvalueforecastname)
- [Id](#id)
- [InitialValueAmt](#initialvalueamt)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GiftId](#kq_giftid)
- [KQ_Id](#kq_id)
- [LastUpdatedDate](#lastupdateddate)
- [MaturityDate](#maturitydate)
- [ProjectedValueAmt](#projectedvalueamt)
- [StartDate](#startdate)

### ActuarialFactorNumber

- **Field API Name:** `ActuarialFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A factor based on actuarial assumptions that's used to calculate the gift's future value.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentValueAmt

- **Field API Name:** `CurrentValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The gift's current value.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GiftId

- **Field API Name:** `GiftId__c`
- **Data Type:** TEXT
- **Description:** The gift associated with the gift value, used to track how a gift's value aligns with the gift commitment over time.

### GiftObject

- **Field API Name:** `GiftObject__c`
- **Data Type:** TEXT
- **Description:** The gift record's object associated with the gift value forecast.

### GiftValueForecastName

- **Field API Name:** `GiftValueForecastName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the gift value forecast.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InitialValueAmt

- **Field API Name:** `InitialValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The gift's initial value.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GiftId

- **Field API Name:** `KQ_GiftId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDate

- **Field API Name:** `LastUpdatedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the gift's value was last updated.

### MaturityDate

- **Field API Name:** `MaturityDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the gift's expected to mature.

### ProjectedValueAmt

- **Field API Name:** `ProjectedValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The gift's projected value at maturity.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date for tracking the gift's value.
