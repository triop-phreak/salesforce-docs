---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f87165ef33dfd4b29c037c0aa3c0aabf1c6fbb95731959c5e5e7947185d99864
title: Account Tier Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accounttierdefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accounttierdefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcacbb85679982e6b4758b79e75d71ff34f0b3ba7b0eb25f9a7b9ff2f6688e55
products:
  - Data 360
---
# Account Tier Definition DMO

Represents a marketing account tier definition used to organize and prioritize accounts.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__AccountTierDefinitionDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MasterLabelName](#masterlabelname)
- [MaxAccountCount](#maxaccountcount)
- [MinimumScoreNumber](#minimumscorenumber)
- [Status](#status)
- [TierRankNbr](#tierranknbr)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `std__CreatedById__c`
- **Data Type:** TEXT
- **Description:** Creator user identifier.

### CreatedDateTime

- **Field API Name:** `std__CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Source create timestamp.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `std__Description__c`
- **Data Type:** TEXT
- **Description:** Business description of the tier definition.

### DeveloperName

- **Field API Name:** `std__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Stable API identifier for the tier definition.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary key of the account tier definition record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `std__KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_LastModifiedById

- **Field API Name:** `std__KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `std__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Last modifier user identifier.

### LastModifiedDateTime

- **Field API Name:** `std__LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Source last-modified timestamp.

### MasterLabelName

- **Field API Name:** `std__MasterLabelName__c`
- **Data Type:** TEXT
- **Description:** Customer-facing display name for the tier definition.

### MaxAccountCount

- **Field API Name:** `std__MaxAccountCount__c`
- **Data Type:** DOUBLE
- **Description:** Optional advisory maximum account count for the tier.

### MinimumScoreNumber

- **Field API Name:** `std__MinimumScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Minimum account score used for this tier when automatic tiering is based on score.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** Lifecycle status of the tier definition.

### TierRankNbr

- **Field API Name:** `std__TierRankNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric priority position of the tier definition.
