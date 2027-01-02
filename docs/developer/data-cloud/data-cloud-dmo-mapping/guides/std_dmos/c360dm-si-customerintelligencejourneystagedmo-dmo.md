---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 527d8efac424d15f0b4e333014a92ac79ab49a55d2c046cba5e45faf3c76518a
title: Customer Intelligence Journey Stage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-customerintelligencejourneystagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-customerintelligencejourneystagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6665965556af992c50dadca942f193ca77917bef93d70df96447d1ac0f283ce
products:
  - Data 360
---
# Customer Intelligence Journey Stage DMO

The Journey Stage object represents a customer-defined phase of the customer lifecycle.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CustomerIntelligenceJourneyStage_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessAreaName](#businessareaname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [JourneyStageName](#journeystagename)
- [KQ_Id](#kq_id)

### BusinessAreaName

- **Field API Name:** `BusinessAreaName__c`
- **Data Type:** TEXT
- **Description:** The business area this user journey stage belongs to. Possible values are Sales Cloud, Service Cloud, Marketing Cloud, Revenue Cloud, Field Service Cloud, Commerce Cloud, Loyalty Cloud, Referral Cloud, and Financial Service Cloud. The default value is Service Cloud.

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

### DescriptionText

- **Field API Name:** `DescriptionText__c`
- **Data Type:** TEXT
- **Description:** The details of what this stage represents.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Customer Intelligence Journey Stage record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the stage is currently active for new mappings (true) or not (false). The default value is false.

### JourneyStageName

- **Field API Name:** `JourneyStageName__c`
- **Data Type:** TEXT
- **Description:** Name of the customer-defined phase of the customer lifecycle.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
