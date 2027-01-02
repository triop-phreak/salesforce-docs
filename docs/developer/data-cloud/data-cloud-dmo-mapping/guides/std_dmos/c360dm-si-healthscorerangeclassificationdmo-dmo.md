---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d452c5de6af11c517f569b8ce298b77c0006c91e6eb5b256fd36443051b5fc5
title: Health Score Range Classification DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthscorerangeclassificationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthscorerangeclassificationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ab0c3caf82b24ccc09696a67c4346780a95c976c99601a5359b2257a8003ba3
products:
  - Data 360
---
# Health Score Range Classification DMO

## Object Properties

**Object API Name:** `ssot__HealthScoreRangeClassification__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ScoreCategoryId** has a FOREIGNKEY relationship with the [Health Score Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthscorecategorydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClassificationColorName](#classificationcolorname)
- [ClassificationName](#classificationname)
- [ColorHexadecimalCodeText](#colorhexadecimalcodetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ScoreCategoryId](#kq_scorecategoryid)
- [RangeEndValueNumber](#rangeendvaluenumber)
- [RangeStartValueNumber](#rangestartvaluenumber)
- [ScoreCategoryId](#scorecategoryid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClassificationColorName

- **Field API Name:** `ssot__ClassificationColorName__c`
- **Data Type:** TEXT
- **Description:** Human readable color name assigned to score classification.

### ClassificationName

- **Field API Name:** `ssot__ClassificationName__c`
- **Data Type:** TEXT
- **Description:** Name of the classification for a score range.

### ColorHexadecimalCodeText

- **Field API Name:** `ssot__ColorHexadecimalCodeText__c`
- **Data Type:** TEXT
- **Description:** Colour assigned to score classification (Hex codes).

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Required. The API name of the health score range classification. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthScoreRangeClassification record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ScoreCategoryId

- **Field API Name:** `KQ_ScoreCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ScoreCategoryId

### RangeEndValueNumber

- **Field API Name:** `ssot__RangeEndValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** End Value for the score range classification.

### RangeStartValueNumber

- **Field API Name:** `ssot__RangeStartValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Start Value for the score range classification.

### ScoreCategoryId

- **Field API Name:** `ssot__ScoreCategoryId__c`
- **Data Type:** TEXT
- **Description:** Column name of the given CI table in which 'Id of the corresponding Patient' is stored.
