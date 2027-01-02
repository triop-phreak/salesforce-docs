---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8c5aa95a76606ee25ce784667d55d9b0bbc838cd60c7d8796426f6409a34ada
title: Crbn Credit Alloc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-crbncreditallocdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditallocdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acdac884339f2f98b948ce69399b0ff493f801ce9b85bb17cd6eb39c6565cbbe
products:
  - Data 360
---
# Crbn Credit Alloc DMO

Carbon Credit Allocation represents information about how the carbon credits are allocated by an organization to offset their emissions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CrbnCreditAlloc_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AnnualEmssnInventoryId** has a FOREIGNKEY relationship with the [Annual Emissions Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-annualemissionsinventorydmo-dmo.md) `Id` field.


## Fields

- [AllocatedCarbonCrCostAmt](#allocatedcarboncrcostamt)
- [AnnualEmssnInventoryId](#annualemssninventoryid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrbnCreditAllocName](#crbncreditallocname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AnnualEmssnInventoryId](#kq_annualemssninventoryid)
- [KQ_Id](#kq_id)
- [NetEmissionsInTco2eNbr](#netemissionsintco2enbr)
- [NetScope1EmssnInTco2eNbr](#netscope1emssnintco2enbr)
- [NetScope2EmssnInTco2eNbr](#netscope2emssnintco2enbr)
- [NetScope3EmssnInTco2eNbr](#netscope3emssnintco2enbr)
- [Scp1CrbnCrAllocInTco2eNbr](#scp1crbncrallocintco2enbr)
- [Scp2CrbnCrAllocInTco2eNbr](#scp2crbncrallocintco2enbr)
- [Scp3CrbnCrAllocInTco2eNbr](#scp3crbncrallocintco2enbr)
- [TotalCrbnCrAllocInTco2eNbr](#totalcrbncrallocintco2enbr)
- [TotalEmssnInTco2eNbr](#totalemssnintco2enbr)
- [TotalScope1EmssnInTco2eNbr](#totalscope1emssnintco2enbr)
- [TotalScope2EmssnInTco2eNbr](#totalscope2emssnintco2enbr)
- [TotalScope3EmssnInTco2eNbr](#totalscope3emssnintco2enbr)
- [Year](#year)

### AllocatedCarbonCrCostAmt

- **Field API Name:** `AllocatedCarbonCrCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the allocated carbon cr cost amt. Do not include currency symbols or commas.

### AnnualEmssnInventoryId

- **Field API Name:** `AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrbnCreditAllocName

- **Field API Name:** `CrbnCreditAllocName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn credit alloc name.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AnnualEmssnInventoryId

- **Field API Name:** `KQ_AnnualEmssnInventoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AnnualEmssnInventoryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NetEmissionsInTco2eNbr

- **Field API Name:** `NetEmissionsInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net emissions in tco2e nbr. Do not include currency symbols or commas.

### NetScope1EmssnInTco2eNbr

- **Field API Name:** `NetScope1EmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net scope1 emssn in tco2e nbr. Do not include currency symbols or commas.

### NetScope2EmssnInTco2eNbr

- **Field API Name:** `NetScope2EmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net scope2 emssn in tco2e nbr. Do not include currency symbols or commas.

### NetScope3EmssnInTco2eNbr

- **Field API Name:** `NetScope3EmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net scope3 emssn in tco2e nbr. Do not include currency symbols or commas.

### Scp1CrbnCrAllocInTco2eNbr

- **Field API Name:** `Scp1CrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the scp1 crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.

### Scp2CrbnCrAllocInTco2eNbr

- **Field API Name:** `Scp2CrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the scp2 crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.

### Scp3CrbnCrAllocInTco2eNbr

- **Field API Name:** `Scp3CrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the scp3 crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.

### TotalCrbnCrAllocInTco2eNbr

- **Field API Name:** `TotalCrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.

### TotalEmssnInTco2eNbr

- **Field API Name:** `TotalEmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total emssn in tco2e nbr. Do not include currency symbols or commas.

### TotalScope1EmssnInTco2eNbr

- **Field API Name:** `TotalScope1EmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total scope1 emssn in tco2e nbr. Do not include currency symbols or commas.

### TotalScope2EmssnInTco2eNbr

- **Field API Name:** `TotalScope2EmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total scope2 emssn in tco2e nbr. Do not include currency symbols or commas.

### TotalScope3EmssnInTco2eNbr

- **Field API Name:** `TotalScope3EmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total scope3 emssn in tco2e nbr. Do not include currency symbols or commas.

### Year

- **Field API Name:** `Year__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the year.
