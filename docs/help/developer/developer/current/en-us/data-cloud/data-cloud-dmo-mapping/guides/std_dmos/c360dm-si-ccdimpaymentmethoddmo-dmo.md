---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1b9dd2cbe5b9ad08c51a329e7b2d997a8d6f9c23b16b7146fc5fb97a49dbda1
title: Cc Dim Payment Method DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimpaymentmethoddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimpaymentmethoddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe8d42834728c45f3fbe43abaac7ec9978c48479c58f64d104d66c4b0c979033
products:
  - Data 360
---
# Cc Dim Payment Method DMO

This DMO contains payment method dimension data from ccdw_dim_payment_method. Each record represents a unique payment method used in transactions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimPaymentMethod_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayName](#displayname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [NaturalPaymentMethodIdentifier](#naturalpaymentmethodidentifier)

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

### DisplayName

- **Field API Name:** `DisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the payment method.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a payment method.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this row was added or updated.

### NaturalPaymentMethodIdentifier

- **Field API Name:** `NaturalPaymentMethodIdentifier__c`
- **Data Type:** TEXT
- **Description:** Normalized payment method identifier.
