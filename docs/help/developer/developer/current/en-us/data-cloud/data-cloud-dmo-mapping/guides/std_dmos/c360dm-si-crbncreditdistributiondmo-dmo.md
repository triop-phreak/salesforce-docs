---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4db9d17d11c25b085c407dd045269190152d83a4eced42e9193b1437a38c131
title: Crbn Credit Distribution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-crbncreditdistributiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditdistributiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dd6c1fc7cafa2d22f3803f698a45217588c6541c546adbe793b6bfc72c91cd2
products:
  - Data 360
---
# Crbn Credit Distribution DMO

Carbon Credit Distribution represents a junction between the sustainability credit and carbon credit allocation objects. Emissions activities are represented on this object to offset emissions for carb credit allocation items.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CrbnCreditDistribution_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CrbnCreditAllocId** has a FOREIGNKEY relationship with the [Crbn Credit Alloc DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditallocdmo-dmo.md) `Id` field.
- **EmissionsActivityId** has a FOREIGNKEY relationship with the [Emissions Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsactivitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrbnCrAllocDate](#crbncrallocdate)
- [CrbnCreditAllocId](#crbncreditallocid)
- [CrbnCreditDistributionName](#crbncreditdistributionname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionsActivityId](#emissionsactivityid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CrbnCreditAllocId](#kq_crbncreditallocid)
- [KQ_EmissionsActivityId](#kq_emissionsactivityid)
- [KQ_Id](#kq_id)
- [SustainabilityCreditId](#sustainabilitycreditid)
- [TotalCrbnCrAllocCostAmt](#totalcrbncralloccostamt)
- [TotalCrbnCrAllocInTco2eNbr](#totalcrbncrallocintco2enbr)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrbnCrAllocDate

- **Field API Name:** `CrbnCrAllocDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the crbn cr alloc date in the YYYY-MM-DD format.

### CrbnCreditAllocId

- **Field API Name:** `CrbnCreditAllocId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CrbnCreditDistributionName

- **Field API Name:** `CrbnCreditDistributionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn credit distribution name.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionsActivityId

- **Field API Name:** `EmissionsActivityId__c`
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

### KQ_CrbnCreditAllocId

- **Field API Name:** `KQ_CrbnCreditAllocId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CrbnCreditAllocId

### KQ_EmissionsActivityId

- **Field API Name:** `KQ_EmissionsActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmissionsActivityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SustainabilityCreditId

- **Field API Name:** `SustainabilityCreditId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalCrbnCrAllocCostAmt

- **Field API Name:** `TotalCrbnCrAllocCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total crbn cr alloc cost amt. Do not include currency symbols or commas.

### TotalCrbnCrAllocInTco2eNbr

- **Field API Name:** `TotalCrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.
