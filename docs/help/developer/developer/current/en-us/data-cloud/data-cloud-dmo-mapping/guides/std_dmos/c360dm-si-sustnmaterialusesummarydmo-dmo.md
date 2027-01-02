---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d0e98414f657e967657ff272570fe41d225e19b21d9afcf7ae97af848361b9d
title: Sustn Material Use Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustnmaterialusesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustnmaterialusesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 530f5b71f53813f2cc2cfd1c649c0965a6a6552320b11a88e306ebd10aa1def1
products:
  - Data 360
---
# Sustn Material Use Summary DMO

Represents the circular economy information that a company discloses as part of ESRS E5 - Resource use and circular economy.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SustnMaterialUseSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [E5AntcpFinclEffMaterialRisksAmt](#e5antcpfincleffmaterialrisksamt)
- [E5PctBiologicalMaterialsPct](#e5pctbiologicalmaterialspct)
- [E5PctWtScndReusedRecycCmpntPct](#e5pctwtscndreusedrecyccmpntpct)
- [E5RateRecyclableCntntProductsRt](#e5raterecyclablecntntproductsrt)
- [E5RtRecyclableCntntPrdctPkgRt](#e5rtrecyclablecntntprdctpkgrt)
- [E5WtPrdctTechBiolMaterialsQty](#e5wtprdcttechbiolmaterialsqty)
- [E5WtScndReusedRecycComponentsQty](#e5wtscndreusedrecyccomponentsqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [SubsidiaryAccountId](#subsidiaryaccountid)
- [SustnMaterialUseSummaryName](#sustnmaterialusesummaryname)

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
- **Description:** A description of the sustainability material use summary.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period that the sustainability material use summary applies to.

### E5AntcpFinclEffMaterialRisksAmt

- **Field API Name:** `E5AntcpFinclEffMaterialRisksAmt__c`
- **Data Type:** DOUBLE
- **Description:** The anticipated financial effects of material risks and opportunities that arise from resource use and circular economy-related impacts.

### E5PctBiologicalMaterialsPct

- **Field API Name:** `E5PctBiologicalMaterialsPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of biological materials and biofuels used for non-energy purposes that the company uses to manufacture its products and services, including packaging, and that are sustainably sourced.

### E5PctWtScndReusedRecycCmpntPct

- **Field API Name:** `E5PctWtScndReusedRecycCmpntPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of secondary reused or recycled components, secondary intermediary products, and secondary materials that the company uses to manufacture its products and services.

### E5RateRecyclableCntntProductsRt

- **Field API Name:** `E5RateRecyclableCntntProductsRt__c`
- **Data Type:** DOUBLE
- **Description:** The rate of recyclable content in products.

### E5RtRecyclableCntntPrdctPkgRt

- **Field API Name:** `E5RtRecyclableCntntPrdctPkgRt__c`
- **Data Type:** DOUBLE
- **Description:** The rate of recyclable content in product packaging.

### E5WtPrdctTechBiolMaterialsQty

- **Field API Name:** `E5WtPrdctTechBiolMaterialsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total weight of products and technical and biological materials that the company uses during the reporting period, in kilograms (kg).

### E5WtScndReusedRecycComponentsQty

- **Field API Name:** `E5WtScndReusedRecycComponentsQty__c`
- **Data Type:** DOUBLE
- **Description:** The absolute weight of secondary reused or recycled components, secondary intermediary products, and secondary materials that the company uses to manufacture its products and services, including packaging, in kilograms (kg).

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the sustainability material use summary record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DisclsReportingPeriodId

- **Field API Name:** `KQ_DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclsReportingPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.

### SustnMaterialUseSummaryName

- **Field API Name:** `SustnMaterialUseSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability material use summary record.
