---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32f391e7badb43cca35f7e350b6c7d965da75966c4a89f799d146d72ba3b7089
title: Supplier Risk Score DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-supplierriskscoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierriskscoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9707fa2f8aad66f8ebb8afad39d7b1ca6b86d03d685b95813cd194235d69f39
products:
  - Data 360
---
# Supplier Risk Score DMO

Risk scores from multiple sources with 4-level hierarchy support for vendor-agnostic scoring.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SupplierRiskScore_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.
- **ScoreScopeId** has a FOREIGNKEY relationship with the [Supplier Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.md) `Id` field.
- **ScoreScopeId** has a FOREIGNKEY relationship with the [Account Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountlocationdmo-dmo.md) `Id` field.


## Fields

- [AsOfDateTime](#asofdatetime)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ScoreScopeId](#kq_scorescopeid)
- [KQ_SupplierId](#kq_supplierid)
- [Name](#name)
- [NormalizedScoreNbr](#normalizedscorenbr)
- [RawScoreTxt](#rawscoretxt)
- [ScoreRationaleTxt](#scorerationaletxt)
- [ScoreScopeId](#scorescopeid)
- [ScoreScopeObjectTxt](#scorescopeobjecttxt)
- [SourceSystemName](#sourcesystemname)
- [Subcategory](#subcategory)
- [SupplierId](#supplierid)

### AsOfDateTime

- **Field API Name:** `AsOfDateTime__c`
- **Data Type:** DATETIME
- **Description:** The effective date and time of the score, representing the score as of that point in time.

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** The top-level risk category for this score.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the risk score record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ScoreScopeId

- **Field API Name:** `KQ_ScoreScopeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ScoreScopeId

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The name of this risk score record.

### NormalizedScoreNbr

- **Field API Name:** `NormalizedScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The blended 0–100 risk score. A higher value indicates greater risk.

### RawScoreTxt

- **Field API Name:** `RawScoreTxt__c`
- **Data Type:** TEXT
- **Description:** The original vendor value in the vendor's native scale. Null for blended or computed scores.

### ScoreRationaleTxt

- **Field API Name:** `ScoreRationaleTxt__c`
- **Data Type:** TEXT
- **Description:** An explanation of how this risk score was calculated, or any additional context about it.

### ScoreScopeId

- **Field API Name:** `ScoreScopeId__c`
- **Data Type:** TEXT
- **Description:** The supply-side entity (such as a supplier product or supplier location) being scored.

### ScoreScopeObjectTxt

- **Field API Name:** `ScoreScopeObjectTxt__c`
- **Data Type:** TEXT
- **Description:** The type of entity referenced by the score scope.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The vendor that provided this score. A null value indicates a blended or normalized score (L2/L4).

### Subcategory

- **Field API Name:** `Subcategory__c`
- **Data Type:** TEXT
- **Description:** A finer dimension within the risk category. A null value indicates a category-level composite (L3/L4).

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier this risk score belongs to.
