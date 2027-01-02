---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1c03fbe896a493e666cc952f3f7703dd1b948c49a0e2ac352fe33f704b487c8
title: Account Plan Related Object Analysis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanrelatedobjectanalysisdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanrelatedobjectanalysisdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ffe5e857ccde6f6221a8de2df088dcbe931cb4cf44d318f2a841598d1823deb
products:
  - Data 360
---
# Account Plan Related Object Analysis DMO

Represents the strategic analyses done on objects related to the account plan. This object helps to identify various internal and external factors that could potentially affect the plan, its objectives, or any related objects.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanRelatedObjectAnalysis_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.
- **RelatedObjectRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **RelatedObjectRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanId](#accountplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EconomicalAnalysisInfoText](#economicalanalysisinfotext)
- [EnvironmentalAnalysisInfoText](#environmentalanalysisinfotext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanId](#kq_accountplanid)
- [KQ_Id](#kq_id)
- [KQ_RelatedObjectRecordId](#kq_relatedobjectrecordid)
- [LegalAnalysisInfoText](#legalanalysisinfotext)
- [OpportunitiesAnalysisInfoText](#opportunitiesanalysisinfotext)
- [PoliticalAnalysisInfoText](#politicalanalysisinfotext)
- [RelatedObject](#relatedobject)
- [RelatedObjectRecordId](#relatedobjectrecordid)
- [SocialAnalysisInfoText](#socialanalysisinfotext)
- [StrengthAnalysisInfoText](#strengthanalysisinfotext)
- [TechnologicalAnalysisInfoText](#technologicalanalysisinfotext)
- [ThreatsAnalysisInfoText](#threatsanalysisinfotext)
- [WeaknessAnalysisInfoText](#weaknessanalysisinfotext)

### AccountPlanId

- **Field API Name:** `AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### EconomicalAnalysisInfoText

- **Field API Name:** `EconomicalAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the economical analysis info text.

### EnvironmentalAnalysisInfoText

- **Field API Name:** `EnvironmentalAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the environmental analysis info text.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountPlanId

- **Field API Name:** `KQ_AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedObjectRecordId

- **Field API Name:** `KQ_RelatedObjectRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedObjectRecordId

### LegalAnalysisInfoText

- **Field API Name:** `LegalAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the legal analysis info text.

### OpportunitiesAnalysisInfoText

- **Field API Name:** `OpportunitiesAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the opportunities analysis info text.

### PoliticalAnalysisInfoText

- **Field API Name:** `PoliticalAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the political analysis info text.

### RelatedObject

- **Field API Name:** `RelatedObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related object.

### RelatedObjectRecordId

- **Field API Name:** `RelatedObjectRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SocialAnalysisInfoText

- **Field API Name:** `SocialAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the social analysis info text.

### StrengthAnalysisInfoText

- **Field API Name:** `StrengthAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the strength analysis info text.

### TechnologicalAnalysisInfoText

- **Field API Name:** `TechnologicalAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the technological analysis info text.

### ThreatsAnalysisInfoText

- **Field API Name:** `ThreatsAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the threats analysis info text.

### WeaknessAnalysisInfoText

- **Field API Name:** `WeaknessAnalysisInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the weakness analysis info text.
