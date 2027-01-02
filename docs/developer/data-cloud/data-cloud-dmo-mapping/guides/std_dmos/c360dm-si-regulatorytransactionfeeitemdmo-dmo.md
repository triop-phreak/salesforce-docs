---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a92ddb755ed2bad9bbf7072685f2c198b46dab69f544726cb31bba95b66a2816
title: Regulatory Transaction Fee Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatorytransactionfeeitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorytransactionfeeitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30dc285d4ba32571cd3cbb85863493008666286993bb132f3e8dae5b18d371fd
products:
  - Data 360
---
# Regulatory Transaction Fee Item DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryTransactionFeeItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulatoryTransactionFeeId** has a FOREIGNKEY relationship with the [Regulatory Transaction Fee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorytransactionfeedmo-dmo.md) `Id` field.


## Fields

- [CalculationInfoText](#calculationinfotext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FeeAmount](#feeamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RegulatoryTransactionFeeId](#kq_regulatorytransactionfeeid)
- [Name](#name)
- [RegulatoryTransactionFeeId](#regulatorytransactionfeeid)

### CalculationInfoText

- **Field API Name:** `ssot__CalculationInfoText__c`
- **Data Type:** TEXT
- **Description:** Meta information to indicate the key information used for calculation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** The additional details about a line item.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeeAmount

- **Field API Name:** `ssot__FeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Fee for the line item.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulatoryTransactionFeeItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulatoryTransactionFeeId

- **Field API Name:** `KQ_RegulatoryTransactionFeeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryTransactionFeeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory transaction fee item.

### RegulatoryTransactionFeeId

- **Field API Name:** `ssot__RegulatoryTransactionFeeId__c`
- **Data Type:** TEXT
- **Description:** RegulatoryTrxnFee for which the Line is associated to.
