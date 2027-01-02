---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e820606ff983411f4387914cebf8a47818d2b94fd29f76f519dd49ae72197ae
title: Email Engagement Score DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailengagementscoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailengagementscoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63ce254c9f57ceef32e62a1bba68be5518666735b672a3de2bbdb80222b0a781
products:
  - Data 360
---
# Email Engagement Score DMO

## Object Properties

**Object API Name:** `ssot__EmailEngagementScore__dlm`  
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
- [EmailClickLikelihood](#emailclicklikelihood)
- [EmailClickScoreNumber](#emailclickscorenumber)
- [EmailEngagementPersona](#emailengagementpersona)
- [EmailOpenLikelihood](#emailopenlikelihood)
- [EmailOpenScoreNumber](#emailopenscorenumber)
- [EmailSubscribeLikelihood](#emailsubscribelikelihood)
- [EmailSubscribeScoreNumber](#emailsubscribescorenumber)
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
- **Description:** Foreign key to Contact Point Email table.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date of creation of the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmailClickLikelihood

- **Field API Name:** `ssot__EmailClickLikelihood__c`
- **Data Type:** TEXT
- **Description:** Likelihood of contact point to click.

### EmailClickScoreNumber

- **Field API Name:** `ssot__EmailClickScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Score indicating the likelihood of a contact point to click.

### EmailEngagementPersona

- **Field API Name:** `ssot__EmailEngagementPersona__c`
- **Data Type:** TEXT
- **Description:** Persona of the contact point based on the scores generated.

### EmailOpenLikelihood

- **Field API Name:** `ssot__EmailOpenLikelihood__c`
- **Data Type:** TEXT
- **Description:** Likelihood of contact point to open the email.

### EmailOpenScoreNumber

- **Field API Name:** `ssot__EmailOpenScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Score indicating the likelihood of a contact point to open the email.

### EmailSubscribeLikelihood

- **Field API Name:** `ssot__EmailSubscribeLikelihood__c`
- **Data Type:** TEXT
- **Description:** Likelihood of contactpoint to subscribe to the email Values could be: Most Likely, More Likely, Least Likely, Less Likely.

### EmailSubscribeScoreNumber

- **Field API Name:** `ssot__EmailSubscribeScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Score indicating the likelihood of a contact point to subscribe.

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
