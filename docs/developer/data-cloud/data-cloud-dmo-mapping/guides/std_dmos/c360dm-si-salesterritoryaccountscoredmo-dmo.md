---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 973547185908dbda0bf8670c39369394ffe24a5cc182397a0c0ed627d205be28
title: Sales Territory Account Score DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesterritoryaccountscoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritoryaccountscoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d12498e12b4901d51a05ec32847bbdc995318d3c062aa371b1abb6fcb66c3815
products:
  - Data 360
---
# Sales Territory Account Score DMO

## Object Properties

**Object API Name:** `ssot__SalesTerritoryAccountScore__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_SalesTerritoryId](#kq_salesterritoryid)
- [Name](#name)
- [RankNumber](#ranknumber)
- [SalesTerritoryId](#salesterritoryid)
- [ScoreExplainabilityInfoText](#scoreexplainabilityinfotext)
- [ScoreOriginName](#scoreoriginname)
- [SnoozeUntilDate](#snoozeuntildate)
- [TotalScoreNumber](#totalscorenumber)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the territory account score.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesTerritoryAccountScore record. Maximum size is 15 characters.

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

### KQ_SalesTerritoryId

- **Field API Name:** `KQ_SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesTerritoryId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The auto generated name of the territory account score record.

### RankNumber

- **Field API Name:** `ssot__RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** The final rank of the territory account based on the total score.

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The territory of the account associated with the territory account score.

### ScoreExplainabilityInfoText

- **Field API Name:** `ssot__ScoreExplainabilityInfoText__c`
- **Data Type:** TEXT
- **Description:** The details about various metrics used to evaluate the territory account score.

### ScoreOriginName

- **Field API Name:** `ssot__ScoreOriginName__c`
- **Data Type:** TEXT
- **Description:** The name of the external calculation agent used by the user to calculate the territory account product message score based on various metrics.

### SnoozeUntilDate

- **Field API Name:** `ssot__SnoozeUntilDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time until when the territory account is snoozed.

### TotalScoreNumber

- **Field API Name:** `ssot__TotalScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The final score for the territory account.
