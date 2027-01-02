---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2043e9acb7a0920c436efbab50e11f84b2a50fa98cb4eeea2921636a5a712f11
title: Business Unit Chnl Type Rate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessunitchnltyperatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessunitchnltyperatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d55fd84883533f4b42000977ef5955a54e345c773af1c5f9a913799ce541974
products:
  - Data 360
---
# Business Unit Chnl Type Rate DMO

Stores channel cost rates for the Marketing Expert System keyed directly off Business Unit.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BusinessUnitChnlTypeRate_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelType](#channeltype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RateNbr](#ratenbr)

### BusinessUnitId

- **Field API Name:** `BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Business Unit.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelType

- **Field API Name:** `ChannelType__c`
- **Data Type:** TEXT
- **Description:** The channel type for this rate entry.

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
- **Description:** Primary key for the channel rate table record

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RateNbr

- **Field API Name:** `RateNbr__c`
- **Data Type:** DOUBLE
- **Description:** The cost rate for the channel.
