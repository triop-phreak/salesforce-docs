---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb22a182a04d3da930833c68187888148716a6e1b04e474dd0c9236dab3533b3
title: Data Use Purpose DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-datausepurposedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b72deb3687a1fc746f5b31238d82f70ec0b1d4c89ac07092b7c5c33246c4b04
products:
  - Data 360
---
# Data Use Purpose DMO

Represents the reason for contacting a prospect or customer, such as for billing, marketing, or surveys

## Object Properties

**Object API Name:** `ssot__DataUsePurpose__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CanDataSubjectOptOut](#candatasubjectoptout)
- [CanMaintainPerContactChannel](#canmaintainpercontactchannel)
- [CanMaintainPerContactPoint](#canmaintainpercontactpoint)
- [CanMaintainPerParty](#canmaintainperparty)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EntityId](#entityid)
- [EntityInstanceId](#entityinstanceid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LegalBasisId](#legalbasisid)
- [Name](#name)

### CanDataSubjectOptOut

- **Field API Name:** `ssot__CanDataSubjectOptOut__c`
- **Data Type:** TEXT
- **Description:** Required. Whether the customer can decline contact for the described purpose.

### CanMaintainPerContactChannel

- **Field API Name:** `ssot__CanMaintainPerContactChannel__c`
- **Data Type:** TEXT
- **Description:** Should this Data Use Purpose be possible to maintain per contact channel or not.

### CanMaintainPerContactPoint

- **Field API Name:** `ssot__CanMaintainPerContactPoint__c`
- **Data Type:** TEXT
- **Description:** Should this Data Use Purpose be possible to maintain per contact point or not.

### CanMaintainPerParty

- **Field API Name:** `ssot__CanMaintainPerParty__c`
- **Data Type:** TEXT
- **Description:** Should this Data Use Purpose  be possible to maintain per party or not.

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

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Indicates the purpose for contacting a customer.

### EntityId

- **Field API Name:** `ssot__EntityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EntityInstanceId

- **Field API Name:** `ssot__EntityInstanceId__c`
- **Data Type:** TEXT
- **Description:** A Data Use Purpose that's defined for a particular entity such as Sales Order. This can also be defined at the level of a particular instance of that entity.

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
- **Description:** Required. A unique, system-generated identifier for this DataUsePurpose record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LegalBasisId

- **Field API Name:** `ssot__LegalBasisId__c`
- **Data Type:** TEXT
- **Description:** Identifies the legal basis record associated with the data use purpose.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Identifies the reason for contacting a customer. For example, billing or marketing.
