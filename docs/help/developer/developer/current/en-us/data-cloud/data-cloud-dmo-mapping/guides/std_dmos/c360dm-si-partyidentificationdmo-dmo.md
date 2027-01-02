---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1f69ebbdac9cc8d7319e812128e33960a9d46620549ad10e9173b82a40a6edf
title: Party Identification DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyidentificationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyidentificationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 144c38247234d9e01dc6babd0ad8435cb59ea6d1b56d09d94052a8851ac07f5b
products:
  - Data 360
---
# Party Identification DMO

Set of ways to identify a party e.g. driving license, birth certificate

## Object Properties

**Object API Name:** `ssot__PartyIdentification__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CreationEventId](#creationeventid)
- [CreationEventObject](#creationeventobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpiryDate](#expirydate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [IdentificationNumber](#identificationnumber)
- [InternalOrganizationId](#internalorganizationid)
- [IssuedAtLocation](#issuedatlocation)
- [IssuedByAuthority](#issuedbyauthority)
- [IssuedDate](#issueddate)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PartyId](#partyid)
- [PartyIdentificationTypeId](#partyidentificationtypeid)
- [PartyRoleId](#partyroleid)
- [VerifiedByUserId](#verifiedbyuserid)
- [VerifiedDate](#verifieddate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CreationEventId

- **Field API Name:** `ssot__CreationEventId__c`
- **Data Type:** TEXT
- **Description:** An engagement or other event where a user chose to add a new address to their profile.

### CreationEventObject

- **Field API Name:** `ssot__CreationEventObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object for which the CreationEventObjectId identifies one instance.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpiryDate

- **Field API Name:** `ssot__ExpiryDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expiry date.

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
- **Description:** Required. A unique, system-generated identifier for this PartyIdentification record. Maximum size is 36 characters.

### IdentificationNumber

- **Field API Name:** `ssot__IdentificationNumber__c`
- **Data Type:** TEXT
- **Description:** Actual value of identification. For example, driver license B1234456.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuedAtLocation

- **Field API Name:** `ssot__IssuedAtLocation__c`
- **Data Type:** TEXT
- **Description:** Where was the identification issued.

### IssuedByAuthority

- **Field API Name:** `ssot__IssuedByAuthority__c`
- **Data Type:** TEXT
- **Description:** What authority issued the identification.

### IssuedDate

- **Field API Name:** `ssot__IssuedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sued date.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Named descripition of Identification. For example, California State issued Driver's License.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier for the related Party record. Maximum size is 36 characters.

### PartyIdentificationTypeId

- **Field API Name:** `ssot__PartyIdentificationTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** Optionally, in what role/capacity is the party in for this specific document. For example, social security card captured in context of being a worker.

### VerifiedByUserId

- **Field API Name:** `ssot__VerifiedByUserId__c`
- **Data Type:** TEXT
- **Description:** What user verified the document.

### VerifiedDate

- **Field API Name:** `ssot__VerifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the verified date.
