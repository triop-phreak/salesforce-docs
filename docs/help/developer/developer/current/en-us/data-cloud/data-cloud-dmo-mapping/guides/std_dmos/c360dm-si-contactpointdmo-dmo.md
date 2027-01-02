---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95041f5f303256fb815c01e64e6a40826e26eb935124e60a66dc62a595c64e0f
title: Contact Point DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03c751babf13e51a6446bcd4ba2ebe560b6558e3b6b2c151e68e5b26b0c3e5c7
products:
  - Data 360
---
# Contact Point DMO

## Object Properties

**Object API Name:** `ssot__ContactPoint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [BestTimeToContactEndTime](#besttimetocontactendtime)
- [BestTimeToContactStartTime](#besttimetocontactstarttime)
- [BestTimeToContactTimezone](#besttimetocontacttimezone)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForBusinessUse](#forbusinessuse)
- [ForPersonalUse](#forpersonaluse)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsUndeliverable](#isundeliverable)
- [KQ_Id](#kq_id)
- [PartyId](#partyid)
- [PartyRole](#partyrole)
- [PreferredRankNumber](#preferredranknumber)
- [PrimaryFlag](#primaryflag)
- [ProfileFirstCreatedDate](#profilefirstcreateddate)
- [ProfileLastUpdatedDate](#profilelastupdateddate)
- [ProfileOccurrenceCount](#profileoccurrencecount)
- [TimezoneCode](#timezonecode)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active from date.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active to date.

### BestTimeToContactEndTime

- **Field API Name:** `ssot__BestTimeToContactEndTime__c`
- **Data Type:** DATETIME
- **Description:** Best time during day to contact via this contact point.

### BestTimeToContactStartTime

- **Field API Name:** `ssot__BestTimeToContactStartTime__c`
- **Data Type:** DATETIME
- **Description:** Best time during day to contact via this contact point.

### BestTimeToContactTimezone

- **Field API Name:** `ssot__BestTimeToContactTimezone__c`
- **Data Type:** TEXT
- **Description:** Timezone used to determine the best time to contact the individual associated with the contact point.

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

### ForBusinessUse

- **Field API Name:** `ssot__ForBusinessUse__c`
- **Data Type:** TEXT
- **Description:** Is the phone used for business purpose.

### ForPersonalUse

- **Field API Name:** `ssot__ForPersonalUse__c`
- **Data Type:** TEXT
- **Description:** Is the phone used for personal purpose.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactPoint record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsUndeliverable

- **Field API Name:** `ssot__IsUndeliverable__c`
- **Data Type:** TEXT
- **Description:** Used to manage a ContactPoint when messages are bouncing and the address undeliverable.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Party record. Maximum size is 36 characters.

### PartyRole

- **Field API Name:** `ssot__PartyRole__c`
- **Data Type:** TEXT
- **Description:** Role of the party associated with the contact point, such as customer, partner, or supplier.

### PreferredRankNumber

- **Field API Name:** `ssot__PreferredRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specify preferred order of use (1 = highest).

### PrimaryFlag

- **Field API Name:** `ssot__PrimaryFlag__c`
- **Data Type:** TEXT
- **Description:** Is this the primary contact point (cross all contact channels).

### ProfileFirstCreatedDate

- **Field API Name:** `ssot__ProfileFirstCreatedDate__c`
- **Data Type:** DATETIME
- **Description:** First time this contact point (and type) was observed in data source records that contributed to the creation of this party profile.

### ProfileLastUpdatedDate

- **Field API Name:** `ssot__ProfileLastUpdatedDate__c`
- **Data Type:** DATETIME
- **Description:** Last time this contact point (and type) was updated in a data source record that contributed to the creation of this party profile.

### ProfileOccurrenceCount

- **Field API Name:** `ssot__ProfileOccurrenceCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of times this specific contact point (and type) was observed across related data source source records that contributed to the creation of this party profile.

### TimezoneCode

- **Field API Name:** `ssot__TimezoneCode__c`
- **Data Type:** TEXT
- **Description:** What timezone the contact point located in.
