---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd0e54caec9950bdad7a6a9a683742064fabf576f2f93f8205403d59af2bade5
title: Process Exception DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-processexceptiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-processexceptiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8689e180ce356f7ae7245d13aec293039a5e0df857ec93b50ca0227b310ed35
products:
  - Data 360
---
# Process Exception DMO

## Object Properties

**Object API Name:** `ssot__ProcessException__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalReference](#externalreference)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_SalesOrderId](#kq_salesorderid)
- [LastModifiedDate](#lastmodifieddate)
- [Message](#message)
- [Name](#name)
- [ProcessExceptionCategory](#processexceptioncategory)
- [ProcessExceptionPriority](#processexceptionpriority)
- [ProcessExceptionSeverity](#processexceptionseverity)
- [ProcessExceptionSeverityCategory](#processexceptionseveritycategory)
- [ProcessExceptionStatus](#processexceptionstatus)
- [ProcessExceptionStatusCategory](#processexceptionstatuscategory)
- [ProcessExceptionStatusCode](#processexceptionstatuscode)
- [SalesOrderId](#salesorderid)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The ID of the case associated with the ProcessException.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Detailed description of the ProcessException.

### ExternalReference

- **Field API Name:** `ssot__ExternalReference__c`
- **Data Type:** TEXT
- **Description:** Description of external entities associated with the ProcessException.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProcessException record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Message

- **Field API Name:** `ssot__Message__c`
- **Data Type:** TEXT
- **Description:** Short description of the ProcessException.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Process Exception.

### ProcessExceptionCategory

- **Field API Name:** `ssot__ProcessExceptionCategory__c`
- **Data Type:** TEXT
- **Description:** The type of ProcessingException. You can customize the category picklist to represent your business processes. Possible values are: - Fulfillment - Invoicing - Order Activation - Order Approval - Order To Asset - Order Item Summary To Asset - Order To Billing Schedule - Payment The default value is Order Activation.

### ProcessExceptionPriority

- **Field API Name:** `ssot__ProcessExceptionPriority__c`
- **Data Type:** TEXT
- **Description:** Resolution priority for the ProcessException. You can customize the priority picklist to represent your business processes. Possible values are: - High - Low The default value is Low.

### ProcessExceptionSeverity

- **Field API Name:** `ssot__ProcessExceptionSeverity__c`
- **Data Type:** TEXT
- **Description:** Severity of the ProcessException. Each severity value corresponds to one severity category. You can customize the severity picklist to represent your business processes. If you customize the severity picklist, include at least one severity value for each severity category. Possible values are: - High - Low The default value is High.

### ProcessExceptionSeverityCategory

- **Field API Name:** `ssot__ProcessExceptionSeverityCategory__c`
- **Data Type:** TEXT
- **Description:** Severity category of the ProcessException. Each severity category corresponds to one or more severity values. The severity category is used to show the severity icon in the ProcessException list view. Possible values are: - HIGH - LOW - MEDIUM

### ProcessExceptionStatus

- **Field API Name:** `ssot__ProcessExceptionStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the ProcessException. Each status corresponds to one status category, shown here in parentheses. You can customize the status picklist to represent your business processes. If you customize the status picklist, include at least one status value for each status category. Possible values are: - Ignored (Inactive) - New (Active) - Paused (Inactive) - Resolved (Resolved) - Triaged (Active) - Voided (Inactive) The default value is New. Maximum size is 15 characters.

### ProcessExceptionStatusCategory

- **Field API Name:** `ssot__ProcessExceptionStatusCategory__c`
- **Data Type:** TEXT
- **Description:** Status category of the ProcessException. Each status category corresponds to one or more statuses. Possible values are: - ACTIVE - INACTIVE - RESOLVED

### ProcessExceptionStatusCode

- **Field API Name:** `ssot__ProcessExceptionStatusCode__c`
- **Data Type:** TEXT
- **Description:** Status code of the Process exeption. For example, Active, Inactive, or Resolved. The default value is Active.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** ID of the OrderSummary associated with the ProcessException. The ProcessException component is displayed on this OrderSummary. This field is a relationship field. Maximum size is 15 characters.
