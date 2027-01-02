---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7afacfb40a25c6a214c6a16f417a378b9b9b493a04e0da29d14104c2e7c18ee7
title: Email Content DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailcontentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailcontentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2460a36dbedbd66e4fc6479f1c573dcb968368847c4988eb0c690cfa3f1f4d23
products:
  - Data 360
---
# Email Content DMO

## Object Properties

**Object API Name:** `ssot__EmailContent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [APIVersionName](#apiversionname)
- [BodyText](#bodytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryPercent](#deliverypercent)
- [EmailTemplateBodyText](#emailtemplatebodytext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Subject](#subject)
- [TimesUsedQuantity](#timesusedquantity)
- [TotalDeliveredQuantity](#totaldeliveredquantity)
- [TotalHardBouncedQuantity](#totalhardbouncedquantity)
- [TotalOpensQuantity](#totalopensquantity)
- [TotalSentQuantity](#totalsentquantity)
- [TotalSoftBouncedQuantity](#totalsoftbouncedquantity)
- [UITypeText](#uitypetext)

### APIVersionName

- **Field API Name:** `ssot__APIVersionName__c`
- **Data Type:** TEXT
- **Description:** The variant number of the email API used with this template.

### BodyText

- **Field API Name:** `ssot__BodyText__c`
- **Data Type:** TEXT
- **Description:** The contents of the email.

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

### DeliveryPercent

- **Field API Name:** `ssot__DeliveryPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of emails sent based on this email content  that were successfully delivered.

### EmailTemplateBodyText

- **Field API Name:** `ssot__EmailTemplateBodyText__c`
- **Data Type:** TEXT
- **Description:** Text representation of the email message.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EmailContent record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the email asset.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** Content of the subject line.

### TimesUsedQuantity

- **Field API Name:** `ssot__TimesUsedQuantity__c`
- **Data Type:** TEXT
- **Description:** The number of times the email template was used to create published emails.

### TotalDeliveredQuantity

- **Field API Name:** `ssot__TotalDeliveredQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times emails based on this email content  have been successfully delivered.

### TotalHardBouncedQuantity

- **Field API Name:** `ssot__TotalHardBouncedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times emails based on this email content have hard bounced (invalid email address).

### TotalOpensQuantity

- **Field API Name:** `ssot__TotalOpensQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times emails based on this email content have been opened.

### TotalSentQuantity

- **Field API Name:** `ssot__TotalSentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times published emails based on this email content have been sent.

### TotalSoftBouncedQuantity

- **Field API Name:** `ssot__TotalSoftBouncedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times emails based on this email content have soft bounced (returned by server).

### UITypeText

- **Field API Name:** `ssot__UITypeText__c`
- **Data Type:** TEXT
- **Description:** Description of the type of user interface (UI) presented in the received email message.
