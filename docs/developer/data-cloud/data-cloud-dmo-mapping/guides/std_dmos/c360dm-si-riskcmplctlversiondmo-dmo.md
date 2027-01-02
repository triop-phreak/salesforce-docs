---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f129d5a2706208d3ab7cc9179422b40e1e5033d48f3017721e29b61e5806fc
title: Risk Cmpl Ctl Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-riskcmplctlversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskcmplctlversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 708f0aefa4c4524b0f8bd10ab8837fdaf4d238e2ee95661780e81d1b426cff80
products:
  - Data 360
---
# Risk Cmpl Ctl Version DMO

A junction object that links a risk to one or more mitigating controls from the Control Library. This entity is used to accurately calculate the residual risk.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RiskCmplCtlVersion_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **Risk** has a FOREIGNKEY relationship with the [Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskdmo-dmo.md) `Id` field.
- **ComplianceControlVersion** has a FOREIGNKEY relationship with the [Compliance Control Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancecontrolversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceControlVersion](#compliancecontrolversion)
- [ControlWeightPct](#controlweightpct)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectivenessRating](#effectivenessrating)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ComplianceControlVersion](#kq_compliancecontrolversion)
- [KQ_Id](#kq_id)
- [KQ_Risk](#kq_risk)
- [MitigationRationaleTxt](#mitigationrationaletxt)
- [Risk](#risk)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceControlVersion

- **Field API Name:** `ComplianceControlVersion__c`
- **Data Type:** TEXT
- **Description:** The specific control that mitigates the master risk.

### ControlWeightPct

- **Field API Name:** `ControlWeightPct__c`
- **Data Type:** PERCENT
- **Description:** A numerical value ($0-100\%$) that defines the relative importance of an individual control in mitigating a specific risk. It allows for a weighted calculation of the Overall Control Effectivity Score, ensuring that critical controls have a higher impact on residual risk results than minor ones.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectivenessRating

- **Field API Name:** `EffectivenessRating__c`
- **Data Type:** TEXT
- **Description:** An assessment of how effective the control is at mitigating the risk.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ComplianceControlVersion

- **Field API Name:** `KQ_ComplianceControlVersion__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplianceControlVersion

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Risk

- **Field API Name:** `KQ_Risk__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Risk

### MitigationRationaleTxt

- **Field API Name:** `MitigationRationaleTxt__c`
- **Data Type:** TEXT
- **Description:** An explanation of why this control is relevant and how it mitigates the risk.

### Risk

- **Field API Name:** `Risk__c`
- **Data Type:** TEXT
- **Description:** The master risk record to which this control mapping belongs.
