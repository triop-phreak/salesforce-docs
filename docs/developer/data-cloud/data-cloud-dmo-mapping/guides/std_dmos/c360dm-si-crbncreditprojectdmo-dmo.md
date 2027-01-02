---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 083f6e07333c048cf01d4c2bd230f2e494b0d13f2c969a44407333599760c6eb
title: Crbn Credit Project DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-crbncreditprojectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditprojectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61f48623428ad044ca7f4ab40eb7c44056f9ddae34faa94e0532a0d489445923
products:
  - Data 360
---
# Crbn Credit Project DMO

The Carbon Credit Project object represents information about the environmental project that generates carbon credits by removing greenhouse gases or preventing a certain quantity of greenhouse gases from being released.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CrbnCreditProject_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdditionalBenefitsTxt](#additionalbenefitstxt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [CrbnCreditProjectName](#crbncreditprojectname)
- [CrbnCrMethodology](#crbncrmethodology)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperAccountId](#developeraccountid)
- [ExternalIdentifier](#externalidentifier)
- [FundedBy](#fundedby)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MitigationType](#mitigationtype)
- [ProjectType](#projecttype)
- [ProjectUrl](#projecturl)
- [ProjRegistryIdentifier](#projregistryidentifier)
- [Region](#region)
- [StandardsAgencyName](#standardsagencyname)
- [TotalCrbnCrAllocInTco2eNbr](#totalcrbncrallocintco2enbr)
- [TotalCrbnCrAvlInTco2eNbr](#totalcrbncravlintco2enbr)
- [TotalCrbnCrPurchInTco2eNbr](#totalcrbncrpurchintco2enbr)
- [TotalSpendAmt](#totalspendamt)
- [VerifiedBy](#verifiedby)
- [VoluntaryRegistryName](#voluntaryregistryname)

### AdditionalBenefitsTxt

- **Field API Name:** `AdditionalBenefitsTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the additional benefits txt.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `Country__c`
- **Data Type:** TEXT
- **Description:** Country associated with the record or engagement.

### CrbnCreditProjectName

- **Field API Name:** `CrbnCreditProjectName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn credit project name.

### CrbnCrMethodology

- **Field API Name:** `CrbnCrMethodology__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the crbn cr methodology.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### DeveloperAccountId

- **Field API Name:** `DeveloperAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### FundedBy

- **Field API Name:** `FundedBy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the funded by.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MitigationType

- **Field API Name:** `MitigationType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the mitigation type.

### ProjectType

- **Field API Name:** `ProjectType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the project type.

### ProjectUrl

- **Field API Name:** `ProjectUrl__c`
- **Data Type:** URL
- **Description:** The URL for project url.

### ProjRegistryIdentifier

- **Field API Name:** `ProjRegistryIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the proj registry identifier.

### Region

- **Field API Name:** `Region__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the region.

### StandardsAgencyName

- **Field API Name:** `StandardsAgencyName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the standards agency name.

### TotalCrbnCrAllocInTco2eNbr

- **Field API Name:** `TotalCrbnCrAllocInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crbn cr alloc in tco2e nbr. Do not include currency symbols or commas.

### TotalCrbnCrAvlInTco2eNbr

- **Field API Name:** `TotalCrbnCrAvlInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crbn cr avl in tco2e nbr. Do not include currency symbols or commas.

### TotalCrbnCrPurchInTco2eNbr

- **Field API Name:** `TotalCrbnCrPurchInTco2eNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total crbn cr purch in tco2e nbr. Do not include currency symbols or commas.

### TotalSpendAmt

- **Field API Name:** `TotalSpendAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total spend amt. Do not include currency symbols or commas.

### VerifiedBy

- **Field API Name:** `VerifiedBy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the verified by.

### VoluntaryRegistryName

- **Field API Name:** `VoluntaryRegistryName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the voluntary registry name.
