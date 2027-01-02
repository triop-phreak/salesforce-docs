---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a71dcc927c1a13701f9972950d5124f9380832ac94db5628f5f92f6aefc834a1
title: Gift Stewardship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftstewardshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftstewardshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c59a12a7e89119632f0d562639ec01b593967a714858d6383e830e31f8be8484
products:
  - Data 360
---
# Gift Stewardship DMO

Represents the stewardship of a gift by a contact or organization that isn't a donor.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GiftStewardship_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **GiftAgreementId** has a FOREIGNKEY relationship with the [Gift Agreement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftagreementdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DonorPreferencesText](#donorpreferencestext)
- [EndDate](#enddate)
- [GiftAgreementId](#giftagreementid)
- [GiftId](#giftid)
- [GiftObject](#giftobject)
- [GiftStewardshipName](#giftstewardshipname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactId](#kq_contactid)
- [KQ_GiftAgreementId](#kq_giftagreementid)
- [KQ_Id](#kq_id)
- [StartDate](#startdate)
- [TitleName](#titlename)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** A person, household, or organization involved in the stewardship of the gift.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact for the stewardship of the gift.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DonorPreferencesText

- **Field API Name:** `DonorPreferencesText__c`
- **Data Type:** TEXT
- **Description:** The donor's preferences for channels for communicating about the gift.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of stewardship activities for the gift.

### GiftAgreementId

- **Field API Name:** `GiftAgreementId__c`
- **Data Type:** TEXT
- **Description:** The gift under stewardship.

### GiftId

- **Field API Name:** `GiftId__c`
- **Data Type:** TEXT
- **Description:** The gift associated with the gift value, used to track how a gift's value aligns with the gift commitment over time.

### GiftObject

- **Field API Name:** `GiftObject__c`
- **Data Type:** TEXT
- **Description:** The object of the gift associated with the Gift Stewardship.

### GiftStewardshipName

- **Field API Name:** `GiftStewardshipName__c`
- **Data Type:** TEXT
- **Description:** The name of the Gift Stewardship

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_GiftAgreementId

- **Field API Name:** `KQ_GiftAgreementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftAgreementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of stewardship activities for the gift.

### TitleName

- **Field API Name:** `TitleName__c`
- **Data Type:** TEXT
- **Description:** The title of the gift stewardship record.
