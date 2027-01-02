---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92b590b6cf930a5cc6c4b64c63741064068f5dc15f4763a059a9252d451b9ae1
title: Biodiversity Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-biodiversitysummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-biodiversitysummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac73f992e6048f86ba132c27c745a28e6e7dd041063f7d388a19d86658577c01
products:
  - Data 360
---
# Biodiversity Summary DMO

Represents the biodiversity information that a company discloses as part of ESRS E4 - Biodiversity and ecosystems.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BiodiversitySummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [BiodiversitySummaryName](#biodiversitysummaryname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [E4AntcpFinclEffMaterialRisksAmt](#e4antcpfincleffmaterialrisksamt)
- [E4AreaCvInvasiveAlienSpeciesQty](#e4areacvinvasivealienspeciesqty)
- [E4DirIdirCostBiodiversityOfstAmt](#e4diridircostbiodiversityofstamt)
- [E4NatureOrientedAreaOffSiteQty](#e4natureorientedareaoffsiteqty)
- [E4NatureOrientedAreaOnSiteQty](#e4natureorientedareaonsiteqty)
- [E4NbrSiteOwnLsdMngBiodivrsQty](#e4nbrsiteownlsdmngbiodivrsqty)
- [E4NbrSiteOwnLsdMngPrtcAreasCt](#e4nbrsiteownlsdmngprtcareasct)
- [E4NumberInvasiveAlienSpeciesCt](#e4numberinvasivealienspeciesct)
- [E4TotalSealedAreaQty](#e4totalsealedareaqty)
- [E4TotalUseLandQty](#e4totaluselandqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### BiodiversitySummaryName

- **Field API Name:** `BiodiversitySummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the biodiversity summary record.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the biodiversity summary.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period associated with the biodiversity summary.

### E4AntcpFinclEffMaterialRisksAmt

- **Field API Name:** `E4AntcpFinclEffMaterialRisksAmt__c`
- **Data Type:** DOUBLE
- **Description:** The anticipated financial effects of material risks and opportunities that arise from biodiversity and ecosystem-related impacts and dependencies.

### E4AreaCvInvasiveAlienSpeciesQty

- **Field API Name:** `E4AreaCvInvasiveAlienSpeciesQty__c`
- **Data Type:** DOUBLE
- **Description:** The area covered by invasive alien species.

### E4DirIdirCostBiodiversityOfstAmt

- **Field API Name:** `E4DirIdirCostBiodiversityOfstAmt__c`
- **Data Type:** DOUBLE
- **Description:** The direct and indirect costs of biodiversity offsets, expressed in monetary terms.

### E4NatureOrientedAreaOffSiteQty

- **Field API Name:** `E4NatureOrientedAreaOffSiteQty__c`
- **Data Type:** DOUBLE
- **Description:** The total area of nature-oriented land off site.

### E4NatureOrientedAreaOnSiteQty

- **Field API Name:** `E4NatureOrientedAreaOnSiteQty__c`
- **Data Type:** DOUBLE
- **Description:** The total area of nature-oriented land on site.

### E4NbrSiteOwnLsdMngBiodivrsQty

- **Field API Name:** `E4NbrSiteOwnLsdMngBiodivrsQty__c`
- **Data Type:** DOUBLE
- **Description:** The area of sites owned, leased, or managed by the company in or near biodiversity-sensitive areas or key biodiversity areas that the company negatively affects.

### E4NbrSiteOwnLsdMngPrtcAreasCt

- **Field API Name:** `E4NbrSiteOwnLsdMngPrtcAreasCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of sites owned, leased, or managed by the company in or near biodiversity-sensitive areas or key biodiversity areas that the company negatively affects.

### E4NumberInvasiveAlienSpeciesCt

- **Field API Name:** `E4NumberInvasiveAlienSpeciesCt__c`
- **Data Type:** DOUBLE
- **Description:** The number of invasive alien species.

### E4TotalSealedAreaQty

- **Field API Name:** `E4TotalSealedAreaQty__c`
- **Data Type:** DOUBLE
- **Description:** The total area covered by impermeable surfaces, such as pavement or buildings.

### E4TotalUseLandQty

- **Field API Name:** `E4TotalUseLandQty__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of land that the company uses.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the biodiversity summary record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.
