---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 127724e34e013c04b6df459187ac8336269ec53e9b6fd6b4dbc9598457a7ce50
title: Mentoring Profile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-mentoringprofiledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-mentoringprofiledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7089cd14e34fb36779b16f2711e1e81f5280183559d9202a98364b26d7c7b156
products:
  - Data 360
---
# Mentoring Profile DMO

## Object Properties

**Object API Name:** `ssot__MentoringProfile__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedRecordId** has a FOREIGNKEY relationship with the [Provider Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providerofferingdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsMentee](#ismentee)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [Name](#name)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [SummaryText](#summarytext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with the Mentoring Profile.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MentoringProfile record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsMentee

- **Field API Name:** `ssot__IsMentee__c`
- **Data Type:** BOOLEAN
- **Description:** Whether or not the Mentoring Profile is for a mentee.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Mentoring Profile.

### RelatedRecordId

- **Field API Name:** `ssot__RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** The Program Enrollment or Provider Offering associated with the Mentoring Profile.

### RelatedRecordObject

- **Field API Name:** `ssot__RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object of the Related Record.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** A summary of information associated with the contact.
