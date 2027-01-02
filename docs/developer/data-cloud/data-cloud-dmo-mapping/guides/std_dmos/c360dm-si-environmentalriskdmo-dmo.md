---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5228a85767162aa546ddfbcc92ff7439ab97cd09561611e470b74438befc7e59
title: Environmental Risk DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-environmentalriskdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-environmentalriskdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bc92d5770bc4444b1da648440230aeb2f6adb7fbf7e3312450b55dd1a87a982
products:
  - Data 360
---
# Environmental Risk DMO

## Object Properties

**Object API Name:** `ssot__EnvironmentalRisk__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AquiferName](#aquifername)
- [BaselineStress](#baselinestress)
- [BusinessQuantifiedRiskAmt](#businessquantifiedriskamt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EnvironmentalRiskName](#environmentalriskname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MajorBasinName](#majorbasinname)
- [MinorBasinName](#minorbasinname)
- [OverallRisk](#overallrisk)
- [RiskType](#risktype)
- [UpdateYear](#updateyear)

### AquiferName

- **Field API Name:** `AquiferName__c`
- **Data Type:** TEXT
- **Description:** The name of the groundwater aquifer system.

### BaselineStress

- **Field API Name:** `BaselineStress__c`
- **Data Type:** TEXT
- **Description:** Specifies the baseline stress that is a ratio of total water withdrawals to available renewable surface and groundwater supplies. Water withdrawals include domestic, industrial, irrigation, and livestock consumptive and non-consumptive uses.

### BusinessQuantifiedRiskAmt

- **Field API Name:** `BusinessQuantifiedRiskAmt__c`
- **Data Type:** CURRENCY
- **Description:** The risk that's identified by an organization using the internal tools and processes.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the environmental risk.

### EnvironmentalRiskName

- **Field API Name:** `EnvironmentalRiskName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EnvironmentalRisk record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MajorBasinName

- **Field API Name:** `MajorBasinName__c`
- **Data Type:** TEXT
- **Description:** The name of the major river basin.

### MinorBasinName

- **Field API Name:** `MinorBasinName__c`
- **Data Type:** TEXT
- **Description:** The name of the minor river basin.

### OverallRisk

- **Field API Name:** `OverallRisk__c`
- **Data Type:** TEXT
- **Description:** Specifies the total risk that’s calculated by aggregating the selected indicators from the categories, such as physical quantity, quality, and regulatory, and reputation risk. Higher values indicate high environmental risk.

### RiskType

- **Field API Name:** `RiskType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of risk related to the environment.

### UpdateYear

- **Field API Name:** `UpdateYear__c`
- **Data Type:** TEXT
- **Description:** Specifies the year when the customer has updated the environment risk.
