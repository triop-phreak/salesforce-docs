---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 553546bf894f6eb71c6d9648ed7cfe59cd175cbb33d160d8b0613f0e905f595a
title: Cc Dim Customer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimcustomerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcustomerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9a420174575a9be1a93ba8e565696063459ad4c6a1ff19d058615b717d5eede
products:
  - Data 360
---
# Cc Dim Customer DMO

This DMO contains detailed information about customers.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimCustomer_std__dlm`  
**Category:** Profile  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Dob](#dob)
- [EmailAddress](#emailaddress)
- [Fax](#fax)
- [FirstName](#firstname)
- [Gender](#gender)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRepeatBuyer](#isrepeatbuyer)
- [JobTitle](#jobtitle)
- [KQ_Id](#kq_id)
- [LastName](#lastname)
- [LastUpdatedDateTime](#lastupdateddatetime)
- [Login](#login)
- [NaturalCustomerId](#naturalcustomerid)
- [PhoneBusiness](#phonebusiness)
- [PhoneHome](#phonehome)
- [PhoneMobile](#phonemobile)
- [PurchaseCount](#purchasecount)
- [Salutation](#salutation)
- [SecondName](#secondname)
- [Suffix](#suffix)
- [Title](#title)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Dob

- **Field API Name:** `Dob__c`
- **Data Type:** DATEONLY
- **Description:** Customer's date of birth.

### EmailAddress

- **Field API Name:** `EmailAddress__c`
- **Data Type:** TEXT
- **Description:** Customer's email address.

### Fax

- **Field API Name:** `Fax__c`
- **Data Type:** TEXT
- **Description:** Customer's fax number.

### FirstName

- **Field API Name:** `FirstName__c`
- **Data Type:** TEXT
- **Description:** Customer's first name.

### Gender

- **Field API Name:** `Gender__c`
- **Data Type:** TEXT
- **Description:** Customer's gender.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a customer.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRepeatBuyer

- **Field API Name:** `IsRepeatBuyer__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer is a repeat buyer.

### JobTitle

- **Field API Name:** `JobTitle__c`
- **Data Type:** TEXT
- **Description:** Customer's job title.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastName

- **Field API Name:** `LastName__c`
- **Data Type:** TEXT
- **Description:** Customer's last name.

### LastUpdatedDateTime

- **Field API Name:** `LastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the customer record was last updated.

### Login

- **Field API Name:** `Login__c`
- **Data Type:** TEXT
- **Description:** Customer's login name or ID.

### NaturalCustomerId

- **Field API Name:** `NaturalCustomerId__c`
- **Data Type:** TEXT
- **Description:** Natural key of the customer, representing the id of the customer in the source system.

### PhoneBusiness

- **Field API Name:** `PhoneBusiness__c`
- **Data Type:** TEXT
- **Description:** Customer's business phone number.

### PhoneHome

- **Field API Name:** `PhoneHome__c`
- **Data Type:** TEXT
- **Description:** Customer's home phone number.

### PhoneMobile

- **Field API Name:** `PhoneMobile__c`
- **Data Type:** TEXT
- **Description:** Customer's mobile phone number.

### PurchaseCount

- **Field API Name:** `PurchaseCount__c`
- **Data Type:** DOUBLE
- **Description:** Total number of purchases made by the customer.

### Salutation

- **Field API Name:** `Salutation__c`
- **Data Type:** TEXT
- **Description:** Customer's salutation (for example, "Mr.", "Ms.").

### SecondName

- **Field API Name:** `SecondName__c`
- **Data Type:** TEXT
- **Description:** Customer's middle name.

### Suffix

- **Field API Name:** `Suffix__c`
- **Data Type:** TEXT
- **Description:** Customer's name suffix.

### Title

- **Field API Name:** `Title__c`
- **Data Type:** TEXT
- **Description:** Customer's title.
