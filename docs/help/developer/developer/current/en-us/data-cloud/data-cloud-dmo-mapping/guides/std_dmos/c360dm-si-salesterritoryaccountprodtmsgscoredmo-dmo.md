---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 879a81bca907b36a15e7dbfca74eb6d425bd80d459748e98b33b1f86ebc38a20
title: Sales Territory Acct Prodt Message Score DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesterritoryaccountprodtmsgscoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritoryaccountprodtmsgscoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2559492c8adbc46b86b61f27cd6b6a7c90f4e6b98061fa3d09841c510ac95351
products:
  - Data 360
---
# Sales Territory Acct Prodt Message Score DMO

## Object Properties

**Object API Name:** `ssot__SalesTerritoryAccountProdtMsgScore__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ProductGuidanceId** has a FOREIGNKEY relationship with the [Product Guidance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productguidancedmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SalesTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_ProductGuidanceId](#kq_productguidanceid)
- [KQ_ProductRecordId](#kq_productrecordid)
- [KQ_SalesTerritoryId](#kq_salesterritoryid)
- [Name](#name)
- [ProductGuidanceId](#productguidanceid)
- [ProductRecordId](#productrecordid)
- [ProductRecordObject](#productrecordobject)
- [RankNumber](#ranknumber)
- [SalesTerritoryId](#salesterritoryid)
- [ScoreExplainabilityInfoText](#scoreexplainabilityinfotext)
- [ScoreOriginName](#scoreoriginname)
- [TotalScoreNumber](#totalscorenumber)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductGuidanceId

- **Field API Name:** `KQ_ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductGuidanceId

### KQ_ProductRecordId

- **Field API Name:** `KQ_ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductRecordId

### KQ_SalesTerritoryId

- **Field API Name:** `KQ_SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesTerritoryId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### ProductGuidanceId

- **Field API Name:** `ssot__ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductRecordId

- **Field API Name:** `ssot__ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductRecordObject

- **Field API Name:** `ssot__ProductRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product record object.

### RankNumber

- **Field API Name:** `ssot__RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the rank number. Do not include currency symbols or commas.

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ScoreExplainabilityInfoText

- **Field API Name:** `ssot__ScoreExplainabilityInfoText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the score explainability info text.

### ScoreOriginName

- **Field API Name:** `ssot__ScoreOriginName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the score origin name.

### TotalScoreNumber

- **Field API Name:** `ssot__TotalScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total score number. Do not include currency symbols or commas.
