---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d62680def3725e5cb106941907b78f956749ed483f4b0d39697239313a8faaf
title: Contact Point Consent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactpointconsentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointconsentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01bfa3437fdc94101fcc90441933d746d8db24fd7d4b49f5e31be1cbc15e32fe
products:
  - Data 360
---
# Contact Point Consent DMO

Where, when, how, for how long, and for what purpose consent has been granted by a party for a specific contact point. Also includes when/whether the party has double opted-in

## Object Properties

**Object API Name:** `ssot__ContactPointConsent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **DataUsePurposeId** has a FOREIGNKEY relationship with the [Data Use Purpose DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **ConsentStatusId** has a FOREIGNKEY relationship with the [Consent Status DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentstatusdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentCapturedDateTime](#consentcaptureddatetime)
- [ConsentCapturedSourceName](#consentcapturedsourcename)
- [ConsentStatusId](#consentstatusid)
- [ContactPointId](#contactpointid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataUsePurposeId](#datausepurposeid)
- [DoubleConsentCaptureDateTime](#doubleconsentcapturedatetime)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConsentStatusId](#kq_consentstatusid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_DataUsePurposeId](#kq_datausepurposeid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [Name](#name)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentCapturedDateTime

- **Field API Name:** `ssot__ConsentCapturedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the consent captured date time.

### ConsentCapturedSourceName

- **Field API Name:** `ssot__ConsentCapturedSourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent captured source name.

### ConsentStatusId

- **Field API Name:** `ssot__ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** The ID of the contact point record through which the customer is consenting to be contacted.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataUsePurposeId

- **Field API Name:** `ssot__DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the data use purpose record that you want to associate this consent with.

### DoubleConsentCaptureDateTime

- **Field API Name:** `ssot__DoubleConsentCaptureDateTime__c`
- **Data Type:** DATETIME
- **Description:** When a country requires double consent pre marketing, when was it captured.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective from date.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective to date.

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
- **Description:** Required. A unique, system-generated identifier for this ContactPointConsent record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ConsentStatusId

- **Field API Name:** `KQ_ConsentStatusId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConsentStatusId

### KQ_ContactPointId

- **Field API Name:** `KQ_ContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointId

### KQ_DataUsePurposeId

- **Field API Name:** `KQ_DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DataUsePurposeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
