---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 691ee970a0b46b32b0e4a9f6f1100e987d27209d0845cd6f8e75dcdf25d4332a
title: Email Engagement Frequency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailengagementfrequencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailengagementfrequencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f5b1a984fdd13f6b5983581baecaaa4535730135b5b8a3029f61919cdd4f2f5
products:
  - Data 360
---
# Email Engagement Frequency DMO

## Object Properties

**Object API Name:** `ssot__EmailEngagementFrequency__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactPointEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointEmailId](#contactpointemailid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailEngagementClassification](#emailengagementclassification)
- [EmailEngagementFrequencyNumber](#emailengagementfrequencynumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactPointEmailId](#kq_contactpointemailid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactPointEmailId

- **Field API Name:** `ssot__ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** reference to existing standard object, ContactPointEmail.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** date of creation.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmailEngagementClassification

- **Field API Name:** `ssot__EmailEngagementClassification__c`
- **Data Type:** TEXT
- **Description:** Classifies the contact-point-id into a bucket based on the frequency and the lower bound and upper bound.

### EmailEngagementFrequencyNumber

- **Field API Name:** `ssot__EmailEngagementFrequencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** A number that tells the frequency of the email for this contact-point-email on this day.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key: unique identifier.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactPointEmailId

- **Field API Name:** `KQ_ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointEmailId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
