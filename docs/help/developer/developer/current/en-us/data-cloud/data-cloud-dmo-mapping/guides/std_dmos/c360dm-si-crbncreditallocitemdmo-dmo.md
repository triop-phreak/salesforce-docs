---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17dcde300ec631d03813d7b21ac2cc42ffba150a4b9e628b9b368607a16e53ab
title: Crbn Credit Alloc Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-crbncreditallocitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditallocitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5daa10d66d6bc74f4f759c4be8e418ce55678ffdcfe2fa42ccad2dbbb815396d
products:
  - Data 360
---
# Crbn Credit Alloc Item DMO

Carbon Credit Allocation Item represents information about carbon credit allocation and emissions related to each emissions activity.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CrbnCreditAllocItem_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CrbnCreditAllocId** has a FOREIGNKEY relationship with the [Crbn Credit Alloc DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditallocdmo-dmo.md) `Id` field.
- **EmissionsActivityId** has a FOREIGNKEY relationship with the [Emissions Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emissionsactivitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrbnCreditAllocId](#crbncreditallocid)
- [CrbnCreditAllocItemName](#crbncreditallocitemname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionsActivityId](#emissionsactivityid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CrbnCreditAllocId](#kq_crbncreditallocid)
- [KQ_EmissionsActivityId](#kq_emissionsactivityid)
- [KQ_Id](#kq_id)
- [NetEmssnInTco2eNbr](#netemssnintco2enbr)
- [TotalCrbnCrAllocInTco2eNbr](#totalcrbncrallocintco2enbr)
- [TotalEmssnInTco2eNbr](#totalemssnintco2enbr)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrbnCreditAllocId

- **Field API Name:** `CrbnCreditAllocId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CrbnCreditAllocItemName

- **Field API Name:** `CrbnCreditAllocItemName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn credit alloc item name.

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

### NetEmssnInTco2eNbr

- **Field API Name:** `NetEmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net emssn in tco2e nbr. Do not include currency symbols or commas.

### TotalCrbnCrAllocInTco2eNbr

- **Field API Name:** `TotalCrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.

### TotalEmssnInTco2eNbr

- **Field API Name:** `TotalEmssnInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total emssn in tco2e nbr. Do not include currency symbols or commas.
