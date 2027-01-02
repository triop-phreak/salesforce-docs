---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 649a01b23862ffdac5d162e27e229643b9121750ba7838862809e6c6098950ac
title: Care Processing Error DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprocessingerrordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprocessingerrordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33aa970db612e707f1b5412ef284d96924c888fd889eb64fa34693f9f39e1f57
products:
  - Data 360
---
# Care Processing Error DMO

Represents an error that occurred during care request processing.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareProcessingError_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareRefRecordId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.
- **CareRefRecordId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **ActionCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ActionCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ErrorCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ErrorCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [ActionCodeSetBundleId](#actioncodesetbundleid)
- [ActionCodeSetId](#actioncodesetid)
- [CareProcessingErrorName](#careprocessingerrorname)
- [CareRefObject](#carerefobject)
- [CareRefRecordId](#carerefrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ErrorCodeSetBundleId](#errorcodesetbundleid)
- [ErrorCodeSetId](#errorcodesetid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActionCodeSetBundleId](#kq_actioncodesetbundleid)
- [KQ_ActionCodeSetId](#kq_actioncodesetid)
- [KQ_CareRefRecordId](#kq_carerefrecordid)
- [KQ_ErrorCodeSetBundleId](#kq_errorcodesetbundleid)
- [KQ_ErrorCodeSetId](#kq_errorcodesetid)
- [KQ_Id](#kq_id)

### ActionCodeSetBundleId

- **Field API Name:** `ActionCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** The code set bundle that's associated with the resolution of the error that occurred when processing an authorization request.

### ActionCodeSetId

- **Field API Name:** `ActionCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set that's associated with the resolution of the error that occurred when processing an authorization request.

### CareProcessingErrorName

- **Field API Name:** `CareProcessingErrorName__c`
- **Data Type:** TEXT
- **Description:** The name of the care processing error.

### CareRefObject

- **Field API Name:** `CareRefObject__c`
- **Data Type:** TEXT
- **Description:** The Care Request Object Name to understand the reference record ID.

### CareRefRecordId

- **Field API Name:** `CareRefRecordId__c`
- **Data Type:** TEXT
- **Description:** The care request, or item, or drug, or care diagnosis reference that's associated with the error.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the error.

### ErrorCodeSetBundleId

- **Field API Name:** `ErrorCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** The code set bundle that's associated with the error that occurred when processing an authorization request.

### ErrorCodeSetId

- **Field API Name:** `ErrorCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set that's associated with the error that occurred when processing an authorization request.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActionCodeSetBundleId

- **Field API Name:** `KQ_ActionCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionCodeSetBundleId

### KQ_ActionCodeSetId

- **Field API Name:** `KQ_ActionCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionCodeSetId

### KQ_CareRefRecordId

- **Field API Name:** `KQ_CareRefRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRefRecordId

### KQ_ErrorCodeSetBundleId

- **Field API Name:** `KQ_ErrorCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ErrorCodeSetBundleId

### KQ_ErrorCodeSetId

- **Field API Name:** `KQ_ErrorCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ErrorCodeSetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
