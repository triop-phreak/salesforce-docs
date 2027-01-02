---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e0e14a72be1d62ffa3a46517cc373941a2121f62fa8ce3ca4a84295dd78d538
title: Party Board Certification DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyboardcertificationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyboardcertificationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d737173f28050e8cc5835f37dc5fad08c0e8673e6aacde7d9cc3e5b89165238
products:
  - Data 360
---
# Party Board Certification DMO

## Object Properties

**Object API Name:** `ssot__PartyBoardCertification__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReceivingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **IssuingPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [BoardName](#boardname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentCertificationDate](#currentcertificationdate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [ExpirationDate](#expirationdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuingPartyId](#issuingpartyid)
- [KQ_Id](#kq_id)
- [KQ_IssuingPartyId](#kq_issuingpartyid)
- [KQ_ReceivingPartyId](#kq_receivingpartyid)
- [PartyBoardCertificationStatus](#partyboardcertificationstatus)
- [PartyBoardCertificationType](#partyboardcertificationtype)
- [ReceivingPartyId](#receivingpartyid)
- [TerminationDate](#terminationdate)
- [TerminationReason](#terminationreason)

### BoardName

- **Field API Name:** `ssot__BoardName__c`
- **Data Type:** TEXT
- **Description:** Name of the organization providing the board certification.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentCertificationDate

- **Field API Name:** `ssot__CurrentCertificationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of board certification.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this Board certification is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this Board certification is no longer effective.

### ExpirationDate

- **Field API Name:** `ssot__ExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** Expiration date of the board certification.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this PartyBoardCertification record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuingPartyId

- **Field API Name:** `ssot__IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party issuing the certification.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuingPartyId

- **Field API Name:** `KQ_IssuingPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingPartyId

### KQ_ReceivingPartyId

- **Field API Name:** `KQ_ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReceivingPartyId

### PartyBoardCertificationStatus

- **Field API Name:** `ssot__PartyBoardCertificationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of certification. For example, Certified.

### PartyBoardCertificationType

- **Field API Name:** `ssot__PartyBoardCertificationType__c`
- **Data Type:** TEXT
- **Description:** The type of certification. Examples from healthcare use-case: Allergy and Immunology, Colon and Rectal Surgery, Emergency Medicine, Internal Medicine.

### ReceivingPartyId

- **Field API Name:** `ssot__ReceivingPartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party receiving the certification.

### TerminationDate

- **Field API Name:** `ssot__TerminationDate__c`
- **Data Type:** DATEONLY
- **Description:** Termination date of the board certification.

### TerminationReason

- **Field API Name:** `ssot__TerminationReason__c`
- **Data Type:** TEXT
- **Description:** Reason for terminating the board certification.
