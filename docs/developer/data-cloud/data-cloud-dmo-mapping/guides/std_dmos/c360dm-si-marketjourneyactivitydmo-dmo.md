---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6865253278073133f35b9c7c07dbcc41be7173052b951e8c1bc951a02b634f34
title: Market Journey Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketjourneyactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da9389a09657465351acbe5ecaa1d388e75a0b53a4238c7cc709df8b82a55298
products:
  - Data 360
---
# Market Journey Activity DMO

## Object Properties

**Object API Name:** `ssot__MarketJourneyActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isActive](#isactive)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [MarketJourneyActivityNbr](#marketjourneyactivitynbr)
- [MarketJourneyActivityNumber](#marketjourneyactivitynumber)
- [Name](#name)
- [TypeName](#typename)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A long description of the Market Journey Activity.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MarketJourneyActivity record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isActive

- **Field API Name:** `ssot__isActive__c`
- **Data Type:** TEXT
- **Description:** True if the Market Journey Activity is actively running.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### MarketJourneyActivityNbr

- **Field API Name:** `ssot__MarketJourneyActivityNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the market journey activity nbr.

### MarketJourneyActivityNumber

- **Field API Name:** `ssot__MarketJourneyActivityNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the market journey activity number.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of a Market Journey Activity.

### TypeName

- **Field API Name:** `ssot__TypeName__c`
- **Data Type:** TEXT
- **Description:** Describes the type of Market Journey Activity.
