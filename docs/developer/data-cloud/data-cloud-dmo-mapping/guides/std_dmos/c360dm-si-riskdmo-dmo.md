---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7680e8203f30799db76fe80c935696b15904e512174ec88329bbd9e3ccbe632a
title: Risk DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-riskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-riskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 173dc65fe319e94ee13841b2a8dee2ca89cce207579a86a0c5695c22ca787ab0
products:
  - Data 360
---
# Risk DMO

A record that represents an active, tracked risk within the risk register. It captures the initial description of a threat and vulnerability pair.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Risk_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RiskSubjectId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.
- **RiskSubjectId** has a FOREIGNKEY relationship with the [Supplier Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.md) `Id` field.
- **RiskSubjectId** has a FOREIGNKEY relationship with the [Account Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountlocationdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsequenceTxt](#consequencetxt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InherentRiskScore](#inherentriskscore)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RiskSubjectId](#kq_risksubjectid)
- [LastDetectedDateTime](#lastdetecteddatetime)
- [NextReviewDate](#nextreviewdate)
- [RankNbr](#ranknbr)
- [ResidualRiskScore](#residualriskscore)
- [ResolvedDateTime](#resolveddatetime)
- [RiskName](#riskname)
- [RiskSourceDateTime](#risksourcedatetime)
- [RiskSubjectId](#risksubjectid)
- [RiskSubjectObjectTxt](#risksubjectobjecttxt)
- [RiskType](#risktype)
- [SeverityLevel](#severitylevel)
- [SourceSystemName](#sourcesystemname)
- [Status](#status)
- [Subcategory](#subcategory)

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** A classification for the risk.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsequenceTxt

- **Field API Name:** `ConsequenceTxt__c`
- **Data Type:** TEXT
- **Description:** Auditors check if you understand how the business gets hurt. Is it a privacy breach (GDPR issue) or a server crash (Availability issue).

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
- **Description:** A detailed explanation of the risk instance.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InherentRiskScore

- **Field API Name:** `InherentRiskScore__c`
- **Data Type:** DOUBLE
- **Description:** The calculated score for the inherent risk.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RiskSubjectId

- **Field API Name:** `KQ_RiskSubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RiskSubjectId

### LastDetectedDateTime

- **Field API Name:** `LastDetectedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the risk score was last reinforced (updated on re-breach).

### NextReviewDate

- **Field API Name:** `NextReviewDate__c`
- **Data Type:** DATETIME
- **Description:** The date for the next periodic review of this risk.

### RankNbr

- **Field API Name:** `RankNbr__c`
- **Data Type:** DOUBLE
- **Description:** An optional numeric field that risk owners can use to sort risks on their custom reports.

### ResidualRiskScore

- **Field API Name:** `ResidualRiskScore__c`
- **Data Type:** DOUBLE
- **Description:** The calculated score for the residual risk.

### ResolvedDateTime

- **Field API Name:** `ResolvedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the risk was resolved.

### RiskName

- **Field API Name:** `RiskName__c`
- **Data Type:** TEXT
- **Description:** The unique name that identifies this specific risk instance.

### RiskSourceDateTime

- **Field API Name:** `RiskSourceDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the risk first occurred or was detected.

### RiskSubjectId

- **Field API Name:** `RiskSubjectId__c`
- **Data Type:** TEXT
- **Description:** Defines the corresponding business entity or supply chain node experiencing the exposure.

### RiskSubjectObjectTxt

- **Field API Name:** `RiskSubjectObjectTxt__c`
- **Data Type:** TEXT
- **Description:** The type of entity experiencing the exposure.

### RiskType

- **Field API Name:** `RiskType__c`
- **Data Type:** TEXT
- **Description:** The classification of the risk, such as Indicator, Event, or Exposure.

### SeverityLevel

- **Field API Name:** `SeverityLevel__c`
- **Data Type:** TEXT
- **Description:** The severity level of the risk.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The originating data source types that triggered the risk.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current state of the risk.

### Subcategory

- **Field API Name:** `Subcategory__c`
- **Data Type:** TEXT
- **Description:** A finer grouping of risks within the risk category.
