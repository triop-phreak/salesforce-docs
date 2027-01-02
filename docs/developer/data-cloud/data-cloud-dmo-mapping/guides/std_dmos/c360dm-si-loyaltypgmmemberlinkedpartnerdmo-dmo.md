---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ea6377157373fc3b85e3ee55ea8f644594a8257a130be1b39f913b1b522b9e7
title: Loyalty Pgm Member Linked Partner DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltypgmmemberlinkedpartnerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltypgmmemberlinkedpartnerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22b57a1c5ec2ede1628c25c2200fbd70d26cd301d0e4c4e015c371d1179ffad5
products:
  - Data 360
---
# Loyalty Pgm Member Linked Partner DMO

Represents the association between a loyalty program member and their membership with a partner. It acts as an association that facilitates points accrual and data exchange in a joint loyalty program.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LoyaltyPgmMemberLinkedPartner_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [LinkDateTime](#linkdatetime)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [UnlinkDateTime](#unlinkdatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### LinkDateTime

- **Field API Name:** `LinkDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the link date time.

### LoyaltyProgramMemberId

- **Field API Name:** `LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyProgramPartnerId

- **Field API Name:** `LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UnlinkDateTime

- **Field API Name:** `UnlinkDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the unlink date time.
