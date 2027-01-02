---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 948939e4c929d2d6f4ebe410e134dbec7df485acb79bb9bb24f0c1098f1068d1
title: Expense Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-expensetypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensetypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d96f4877c354d7ff18b31ba101f5b745a1f90b06b9e9f0b8442e9af7eccfa867
products:
  - Data 360
---
# Expense Type DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ExpenseType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentExpenseTypeId** has a FOREIGNKEY relationship with the [Expense Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensetypedmo-dmo.md) `Id` field.


## Fields

- [AllocationType](#allocationtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClassificationName](#classificationname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [ExpenseAvailabilityType](#expenseavailabilitytype)
- [ExpenseSystemPaymentType](#expensesystempaymenttype)
- [IconName](#iconname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsIncludedInCap](#isincludedincap)
- [KQ_Id](#kq_id)
- [KQ_ParentExpenseTypeId](#kq_parentexpensetypeid)
- [ParentExpenseTypeId](#parentexpensetypeid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [TypeCode](#typecode)

### AllocationType

- **Field API Name:** `AllocationType__c`
- **Data Type:** TEXT
- **Description:** Represents how the expense amount is allocated.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClassificationName

- **Field API Name:** `ClassificationName__c`
- **Data Type:** TEXT
- **Description:** The type of the expense. Estimated expenses are used for planning, and actual expenses indicate when expenses are incurred.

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
- **Description:** This categorizes different kinds of expenditures based on their nature or purpose. It helps in classifying expenses into specific categories such as travel, office supplies, entertainment.

### EffectiveEndDateTime

- **Field API Name:** `EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Represents the effective end date of expense type.

### EffectiveStartDateTime

- **Field API Name:** `EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Represents the effective start date of expense type.

### ExpenseAvailabilityType

- **Field API Name:** `ExpenseAvailabilityType__c`
- **Data Type:** TEXT
- **Description:** Represent the object name for which the expense type is available or applicable.

### ExpenseSystemPaymentType

- **Field API Name:** `ExpenseSystemPaymentType__c`
- **Data Type:** TEXT
- **Description:** Stores Concur's payment type information

### IconName

- **Field API Name:** `IconName__c`
- **Data Type:** TEXT
- **Description:** The name of the icon that is displayed for an expense type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the expense type.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsIncludedInCap

- **Field API Name:** `IsIncludedInCap__c`
- **Data Type:** BOOLEAN
- **Description:** Represents whether the expense is included in the monetary cap.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentExpenseTypeId

- **Field API Name:** `KQ_ParentExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentExpenseTypeId

### ParentExpenseTypeId

- **Field API Name:** `ParentExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** The parent expense type of the record.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the record in the external system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that generated the record.

### TypeCode

- **Field API Name:** `TypeCode__c`
- **Data Type:** TEXT
- **Description:** Maps to Concur's expense type codes/categories
