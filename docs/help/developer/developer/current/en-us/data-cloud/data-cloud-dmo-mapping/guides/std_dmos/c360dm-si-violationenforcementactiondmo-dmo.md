---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6779c06159e959e58eda4892f59d296d4f02b20a19291b096c896f367d05833a
title: Violation Enforcement Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-violationenforcementactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationenforcementactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75c1bcb073be828fb3966f451c2f59b8db3b5ae420521311b4303d2dee468b59
products:
  - Data 360
---
# Violation Enforcement Action DMO

## Object Properties

**Object API Name:** `ssot__ViolationEnforcementAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulatoryCodeViolationId** has a FOREIGNKEY relationship with the [Regulatory Code Violation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeviolationdmo-dmo.md) `Id` field.
- **CaseProceedingResultId** has a FOREIGNKEY relationship with the [Case Proceeding Result DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingresultdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [CaseProceedingResultId](#caseproceedingresultid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplianceDueDateTime](#complianceduedatetime)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DaysOpenCount](#daysopencount)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseProceedingResultId](#kq_caseproceedingresultid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_RegulatoryCodeViolationId](#kq_regulatorycodeviolationid)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [RegulatoryCodeViolationId](#regulatorycodeviolationid)
- [ResolutionNotes](#resolutionnotes)
- [ResolvedDateTime](#resolveddatetime)
- [ViolationEnforcementActionPriority](#violationenforcementactionpriority)
- [ViolationEnforcementActionStatus](#violationenforcementactionstatus)
- [ViolationEnforcementActionType](#violationenforcementactiontype)
- [ViolationEnfrcActnNm](#violationenfrcactnnm)

### CaseProceedingResultId

- **Field API Name:** `ssot__CaseProceedingResultId__c`
- **Data Type:** TEXT
- **Description:** The outcome of a legal case for a participant.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplianceDueDateTime

- **Field API Name:** `ssot__ComplianceDueDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date by which the enforcement action has to be resolved.

### CreatedDateTime

- **Field API Name:** `ssot__CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date on which the enforcement action is created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DaysOpenCount

- **Field API Name:** `ssot__DaysOpenCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of days opens for the violation enforcement action.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the business.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ViolationEnforcementAction record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseProceedingResultId

- **Field API Name:** `KQ_CaseProceedingResultId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseProceedingResultId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_RegulatoryCodeViolationId

- **Field API Name:** `KQ_RegulatoryCodeViolationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryCodeViolationId

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ViolationEnforcementAction's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### RegulatoryCodeViolationId

- **Field API Name:** `ssot__RegulatoryCodeViolationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the violation.

### ResolutionNotes

- **Field API Name:** `ssot__ResolutionNotes__c`
- **Data Type:** TEXT
- **Description:** Resolution notes captured by the agency before closing the violation.

### ResolvedDateTime

- **Field API Name:** `ssot__ResolvedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date on which the enforcement action is resolved.

### ViolationEnforcementActionPriority

- **Field API Name:** `ssot__ViolationEnforcementActionPriority__c`
- **Data Type:** TEXT
- **Description:** Priority of the enforcement action. For example, Critical, High, Medium, Low.

### ViolationEnforcementActionStatus

- **Field API Name:** `ssot__ViolationEnforcementActionStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the enforcement action. For example, Open, Resolved.

### ViolationEnforcementActionType

- **Field API Name:** `ssot__ViolationEnforcementActionType__c`
- **Data Type:** TEXT
- **Description:** Type of the enforcement action. For example, Corrected During Inspection, Notice of Violation, Citation warning, Citation, Civil Penalty.

### ViolationEnfrcActnNm

- **Field API Name:** `ViolationEnfrcActnNm__c`
- **Data Type:** TEXT
- **Description:** Name of the enforcement action.
