---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d05a199a9deaa764d39d923f9c92bd98ea533ac8b606ae284c620684683110a7
title: Gift Agreement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftagreementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftagreementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c551560f99271f63b161c474788509ee6c9682c6bc4d449e3324f14750857bc8
products:
  - Data 360
---
# Gift Agreement DMO

The agreement to accept a gift.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GiftAgreement_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceStatus](#compliancestatus)
- [ContactId](#contactid)
- [ContractId](#contractid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GiftAgreementName](#giftagreementname)
- [GiftAgreementTitle](#giftagreementtitle)
- [GiftType](#gifttype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactId](#kq_contactid)
- [KQ_ContractId](#kq_contractid)
- [KQ_Id](#kq_id)
- [TotalGiftValueAmt](#totalgiftvalueamt)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** A person, household, or organization associated with the gift agreement.

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the gift agreement.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceStatus

- **Field API Name:** `ComplianceStatus__c`
- **Data Type:** TEXT
- **Description:** The status of compliance review for the gift. Example values include Not Yet Submitted, In Review, Compliant

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** A contact for the gift agreement.

### ContractId

- **Field API Name:** `ContractId__c`
- **Data Type:** TEXT
- **Description:** The contract associated with the gift agreement.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GiftAgreementName

- **Field API Name:** `GiftAgreementName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the gift agreement.

### GiftAgreementTitle

- **Field API Name:** `GiftAgreementTitle__c`
- **Data Type:** TEXT
- **Description:** The title of the gift agreement.

### GiftType

- **Field API Name:** `GiftType__c`
- **Data Type:** TEXT
- **Description:** The type of gift. Example values include In Development, Major Gift, Planned Gift

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### TotalGiftValueAmt

- **Field API Name:** `TotalGiftValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total monetary value of the gift as stated in the gift agreement.
