---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b965916e6109fa4070476637d7b532b2e62090b5cbdec36e39109891c5500aa7
title: Bnft Asgnt Bnft Item Code DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bnftasgntbnftitemcodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bnftasgntbnftitemcodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cefad551f51c1ce755b32aba8dc0b944c26d6ce220e8dbc0a189db1ab6b007d
products:
  - Data 360
---
# Bnft Asgnt Bnft Item Code DMO

Represents a junction between a benefit assignment and a benefit item code. Indicates the benefit item assigned to the beneficiary.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BnftAsgntBnftItemCode_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitItemCodeId** has a FOREIGNKEY relationship with the [Benefit Item Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefititemcodedmo-dmo.md) `Id` field.
- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.


## Fields

- [AssignedCodeName](#assignedcodename)
- [BenefitAssignmentId](#benefitassignmentid)
- [BenefitItemCodeId](#benefititemcodeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitAssignmentId](#kq_benefitassignmentid)
- [KQ_BenefitItemCodeId](#kq_benefititemcodeid)
- [KQ_Id](#kq_id)

### AssignedCodeName

- **Field API Name:** `AssignedCodeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the assigned code name.

### BenefitAssignmentId

- **Field API Name:** `BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BenefitItemCodeId

- **Field API Name:** `BenefitItemCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitAssignmentId

- **Field API Name:** `KQ_BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentId

### KQ_BenefitItemCodeId

- **Field API Name:** `KQ_BenefitItemCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitItemCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
