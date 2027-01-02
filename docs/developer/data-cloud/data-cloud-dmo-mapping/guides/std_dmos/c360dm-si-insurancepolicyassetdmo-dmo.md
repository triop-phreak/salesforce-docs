---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6faa448f9954d2087278c84ab563b825c62527c4e13fe97eac1451698cba6b3
title: Insurance Policy Asset DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancepolicyassetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyassetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6ff4fa7280ab9693171f27b068c486820e11b3815625814961e6ed9381ae187
products:
  - Data 360
---
# Insurance Policy Asset DMO

## Object Properties

**Object API Name:** `ssot__InsurancePolicyAsset__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InsurancePolicyId](#insurancepolicyid)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProductId](#productid)
- [RelatedInsurancePolicyAssetId](#relatedinsurancepolicyassetid)
- [StandardFeeAmount](#standardfeeamount)
- [StandardPremiumAmount](#standardpremiumamount)
- [StandardTaxAmount](#standardtaxamount)
- [TermFeeAmount](#termfeeamount)
- [TermPremiumAmount](#termpremiumamount)
- [TermTaxAmount](#termtaxamount)
- [TotalStandardAmount](#totalstandardamount)
- [TotalTermAmount](#totaltermamount)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Asset (Vechicle or RealEstateProperty).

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
- **Description:** Required. A unique, system-generated identifier for this InsurancePolicyAsset record. Maximum size is 15 characters.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Insurance Policy.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the insurance policy asset is active.The default value is 'false'.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Insurance Policy Asset.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related product.

### RelatedInsurancePolicyAssetId

- **Field API Name:** `ssot__RelatedInsurancePolicyAssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Related Insurance Policy Asset.

### StandardFeeAmount

- **Field API Name:** `ssot__StandardFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period.

### StandardPremiumAmount

- **Field API Name:** `ssot__StandardPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period.

### StandardTaxAmount

- **Field API Name:** `ssot__StandardTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period.

### TermFeeAmount

- **Field API Name:** `ssot__TermFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period, prorated based on the policy's effective dates.

### TermPremiumAmount

- **Field API Name:** `ssot__TermPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period, prorated based on the policy's effective dates.

### TermTaxAmount

- **Field API Name:** `ssot__TermTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period, prorated based on the policy's effective dates.

### TotalStandardAmount

- **Field API Name:** `ssot__TotalStandardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of the expected premium, fee, and tax for the policy over the policy period.

### TotalTermAmount

- **Field API Name:** `ssot__TotalTermAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of the expected premium, tax, and fee for the policy over the policy period, prorated based on the policy's effective dates.
