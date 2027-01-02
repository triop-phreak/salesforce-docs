---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a8b597e784ba104a2199467f2ddba06cdb98a7a7aab2fe437c7a7c1d1228c83
title: Tax Filing Contact Point DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxfilingcontactpointdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingcontactpointdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2546daace0d15d848fb081d0a53096efac7190914bf471178ca69901a4688e94
products:
  - Data 360
---
# Tax Filing Contact Point DMO

Junction entity linking a tax filing to the contact point records (address, phone, and email) captured on the return at filing time. Preserves the contact points exactly as filed even if the taxpayer's current contact points later change. Supports many-to-many association between filings and contact points.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxFilingContactPoint_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxFilingId** has a FOREIGNKEY relationship with the [Tax Filing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingdmo-dmo.md) `Id` field.
- **TaxFilingParticipantId** has a FOREIGNKEY relationship with the [Tax Filing Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingparticipantdmo-dmo.md) `Id` field.
- **ContactPointAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **ContactPointPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointAddressId](#contactpointaddressid)
- [ContactPointEmailId](#contactpointemailid)
- [ContactPointPhoneId](#contactpointphoneid)
- [ContactRoleType](#contactroletype)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [TaxFilingId](#taxfilingid)
- [TaxFilingParticipantId](#taxfilingparticipantid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactPointAddressId

- **Field API Name:** `ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** The contact point address record that appeared on this tax filing when it was submitted. The mailing address exactly as filed is preserved even if the taxpayer's current address later changes.

### ContactPointEmailId

- **Field API Name:** `ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** The contact point email record that appeared on this tax filing when it was submitted. The email address exactly as filed is preserved even if the taxpayer's current email later changes.

### ContactPointPhoneId

- **Field API Name:** `ContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** The contact point phone record that appeared on this tax filing when it was submitted. The phone number exactly as filed is preserved even if the taxpayer's current phone later changes.

### ContactRoleType

- **Field API Name:** `ContactRoleType__c`
- **Data Type:** TEXT
- **Description:** The role this contact point served on the tax return, indicating why the address, phone, or email was provided. For example, a refund delivery destination or an in-care-of recipient. Values come from a controlled set (examples: Refund, InCareOf).

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** The identifier for the data connector or source that ingested this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the record in the source system.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this filing contact point.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The multi-tenant identifier used for Data Cloud partitioning.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### TaxFilingId

- **Field API Name:** `TaxFilingId__c`
- **Data Type:** TEXT
- **Description:** The tax filing return this contact point was captured for. Every row belongs to exactly one filing. A filing may have many rows.

### TaxFilingParticipantId

- **Field API Name:** `TaxFilingParticipantId__c`
- **Data Type:** TEXT
- **Description:** The filing participant who the contact records belong to.
