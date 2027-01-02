---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f16aaeb9f1d036183be9f9f833a656671f868fd53308c98196cc3b62ea23a881
title: Asset Sales Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetsalesactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetsalesactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c78e40fcc197aeb378f4ef15738f82bdb15765b9dcee61580c5647dc521a6572
products:
  - Data 360
---
# Asset Sales Action DMO

## Object Properties

**Object API Name:** `ssot__AssetSalesAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [ActionDateTime](#actiondatetime)
- [Amount](#amount)
- [AssetActionCategory](#assetactioncategory)
- [AssetActionType](#assetactiontype)
- [AssetChangeQuantity](#assetchangequantity)
- [AssetId](#assetid)
- [AssetPriceChangeAmount](#assetpricechangeamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [MonthlyRecurringRevenueChangeAmount](#monthlyrecurringrevenuechangeamount)
- [Name](#name)

### ActionDateTime

- **Field API Name:** `ssot__ActionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when an asset action change is recorded. This date can differ from the start date of the related asset state period. For example, a customer cancels a subscription in June, and the subscription expires in October. The date the customer cancels the subscription (June) is the action date of the asset action. The cancellation's effective date (October) is the start date of the asset state period.

### Amount

- **Field API Name:** `ssot__Amount__c`
- **Data Type:** DOUBLE
- **Description:** The delta in the total asset amount resulting from an asset action.

### AssetActionCategory

- **Field API Name:** `ssot__AssetActionCategory__c`
- **Data Type:** TEXT
- **Description:** The business category of the asset action, for use in reporting. Asset action totals are broken out by the picklist values on this required field, and those totals are in turn reflected on assets. Label is Business Category. Possible values are: - Cancellations - Cross-Sells - Downsells - Initial Sale - Other - Renewals - Terms And Conditions Changes - Transfers - Upsells These values are not customizable.

### AssetActionType

- **Field API Name:** `ssot__AssetActionType__c`
- **Data Type:** TEXT
- **Description:** Required. The REST API used to generate the asset action. This field is populated by the system. Valid values are: - Cancel - Change - Convert - Generate  Maximum size is 36 characters.

### AssetChangeQuantity

- **Field API Name:** `ssot__AssetChangeQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The delta in the asset quantity resulting from an asset action. For example, the asset quantity during an asset state period is 20 and the next asset action adds 10. Then this field's value is 10. Label is Change in Quantity.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the related lifecycle-managed asset. Label is Asset. This field is a relationship field. Maximum size is 36 characters.

### AssetPriceChangeAmount

- **Field API Name:** `ssot__AssetPriceChangeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The rollup of product amount from all asset action sources. This field is populated by the system. Label is Change in Product Amount. This field is a calculated field.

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
- **Description:** Required. A unique, system-generated identifier for this AssetSalesAction record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MonthlyRecurringRevenueChangeAmount

- **Field API Name:** `ssot__MonthlyRecurringRevenueChangeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The delta in the asset’s monthly recurring revenue resulting from an asset action. For example, the MRR during an asset state period is $200 and the next asset action adds $100. Then this field’s value is $100. Label is Change in Monthly Recurring Revenue.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the asset action. Label is Name. Maximum size is 255 characters.
