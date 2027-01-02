---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0449b1bb6225ebf2a4e53d53b85cf73f2cd78342a698982f9103ef3a276742af
title: Benefit Disbursement Hold DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitdisbursementholddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementholddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75c6298718570bc39bf600ada2d036158550bba98ae905c2edd75cff9a2890a0
products:
  - Data 360
---
# Benefit Disbursement Hold DMO

The Benefit Disbursement Hold DMO represents a hold on a benefit disbursement.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BenefitDisbursementHold_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **BenefitDisbursementId** has a FOREIGNKEY relationship with the [Benefit Disbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementdmo-dmo.md) `Id` field.


## Fields

- [BenefitDisbursementHoldName](#benefitdisbursementholdname)
- [BenefitDisbursementId](#benefitdisbursementid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitDisbursementId](#kq_benefitdisbursementid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [ReasonCode](#reasoncode)
- [ReasonDescription](#reasondescription)

### BenefitDisbursementHoldName

- **Field API Name:** `BenefitDisbursementHoldName__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit disbursement hold.

### BenefitDisbursementId

- **Field API Name:** `BenefitDisbursementId__c`
- **Data Type:** TEXT
- **Description:** The reference to the benefit disbursement that's associated with the benefit disbursement hold.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the benefit disbursement hold.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitDisbursementId

- **Field API Name:** `KQ_BenefitDisbursementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitDisbursementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### ReasonCode

- **Field API Name:** `ReasonCode__c`
- **Data Type:** TEXT
- **Description:** The code that represents the reason for the benefit disbursement hold.

### ReasonDescription

- **Field API Name:** `ReasonDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the reason for the benefit disbursement hold.
