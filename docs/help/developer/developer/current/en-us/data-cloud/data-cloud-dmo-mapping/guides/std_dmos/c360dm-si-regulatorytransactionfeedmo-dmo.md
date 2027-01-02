---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22874a53531183a21e365533460e61b83a953976e54cad929decffdcce09c3de
title: Regulatory Transaction Fee DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatorytransactionfeedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorytransactionfeedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c7230566459f7a3248ad98b4b2034cc2efd7779d6a65b728ecedb66c4a0b96c
products:
  - Data 360
---
# Regulatory Transaction Fee DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryTransactionFee__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentRecordId** has a FOREIGNKEY relationship with the [Regulatory Code Violation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeviolationdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Violation Enforcement Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationenforcementactiondmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Application Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationitemdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CalculationDateTime](#calculationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueAmount](#dueamount)
- [DueDateTime](#duedatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentRecordId](#kq_parentrecordid)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [PaidAmount](#paidamount)
- [ParentRecordId](#parentrecordid)
- [ParentRecordObject](#parentrecordobject)
- [RegulatoryTransactionFeeStatus](#regulatorytransactionfeestatus)
- [TotalFeeAmount](#totalfeeamount)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Business/Person Account for which Regulatory Transaction Fee is calculated.

### CalculationDateTime

- **Field API Name:** `ssot__CalculationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Effective Date sent to calculation procedure and calculation matrix.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Description of the request.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DueAmount

- **Field API Name:** `DueAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount that is due.

### DueDateTime

- **Field API Name:** `ssot__DueDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date by which Fee needs to be paid, (is used to apply late fee).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RegulatoryTransactionFee record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentRecordId

- **Field API Name:** `KQ_ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the regulatory transaction fee.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The RegulatoryTransactionFee's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### PaidAmount

- **Field API Name:** `PaidAmount__c`
- **Data Type:** CURRENCY
- **Description:** The amount that is paid.

### ParentRecordId

- **Field API Name:** `ssot__ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the context record for the regulatory fee such as Business License, Authorization Application, Visit.

### ParentRecordObject

- **Field API Name:** `ssot__ParentRecordObject__c`
- **Data Type:** TEXT
- **Description:** Name of ther referenced parent object.

### RegulatoryTransactionFeeStatus

- **Field API Name:** `ssot__RegulatoryTransactionFeeStatus__c`
- **Data Type:** TEXT
- **Description:** DRAFT, DUE, PAID, CANCELED.

### TotalFeeAmount

- **Field API Name:** `ssot__TotalFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Cumulative fee amount for all line items.
