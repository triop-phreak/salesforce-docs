---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dcbc2d458aff31824155a961d7c2803ede5aec3e796d963941f5fa8e7ddef7e
title: Planned Gift Annuity Rate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-plannedgiftannuityratedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-plannedgiftannuityratedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 401bc30dc65f43d6c8bef0120d46087136863bac1a210c7e1d2f1e22eb052664
products:
  - Data 360
---
# Planned Gift Annuity Rate DMO

The rate used to calculate payments for a charitable gift annuity.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlannedGiftAnnuityRate_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PlannedGiftId** has a FOREIGNKEY relationship with the [Planned Gift DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-plannedgiftdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [GiftType](#gifttype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PlannedGiftId](#kq_plannedgiftid)
- [MaturityDate](#maturitydate)
- [PlannedGiftAnnuityRateName](#plannedgiftannuityratename)
- [PlannedGiftId](#plannedgiftid)
- [Rate](#rate)
- [StartDate](#startdate)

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

### EffectiveDate

- **Field API Name:** `EffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the annuity rate becomes effective.

### GiftType

- **Field API Name:** `GiftType__c`
- **Data Type:** TEXT
- **Description:** The gift type associated with the gift annuity. Determines the payout rate for the gift. Example values include Charitable Gift Annuity, Deferred Gift Annuity, Charitable Lead Annuity Trust

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PlannedGiftId

- **Field API Name:** `KQ_PlannedGiftId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PlannedGiftId

### MaturityDate

- **Field API Name:** `MaturityDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the annuity payments end.

### PlannedGiftAnnuityRateName

- **Field API Name:** `PlannedGiftAnnuityRateName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the planned gift annuity rate.

### PlannedGiftId

- **Field API Name:** `PlannedGiftId__c`
- **Data Type:** TEXT
- **Description:** The planned gift associated with the gift annuity rate.

### Rate

- **Field API Name:** `Rate__c`
- **Data Type:** PERCENT
- **Description:** The annuity rate used to calculate payments to the donor or beneficiary.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the annuity payments begin.
