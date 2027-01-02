---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c14cae0264fff7f8a63242ce3c22183e63e837b237e9ffd4f847acdb1efd64a8
title: Learner Cost Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnercostitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnercostitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba09f0187f68897db36eccfad88efb3d846ca747ea036c962eacf121195d9611
products:
  - Data 360
---
# Learner Cost Item DMO

The Learner Cost Item DMO represents a line item that is part of a learner's total estimated costs such as tuition, housing, and transportation fees.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LearnerCostItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LearnerCostSummaryId** has a FOREIGNKEY relationship with the [Learner Cost Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnercostsummarydmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EstimatedCostAmount](#estimatedcostamount)
- [ExternalCode](#externalcode)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LearnerCostSummaryId](#kq_learnercostsummaryid)
- [LearnerCostItemName](#learnercostitemname)
- [LearnerCostSummaryId](#learnercostsummaryid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [Type](#type)

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** The category of the learner cost item.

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
- **Description:** The description of the learner cost item.

### EstimatedCostAmount

- **Field API Name:** `EstimatedCostAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total estimated amount of the learner cost item.

### ExternalCode

- **Field API Name:** `ExternalCode__c`
- **Data Type:** TEXT
- **Description:** The code used to categorize the learner cost item in an external system.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The reference to the individual learner that's associated with the learner cost item.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LearnerCostSummaryId

- **Field API Name:** `KQ_LearnerCostSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerCostSummaryId

### LearnerCostItemName

- **Field API Name:** `LearnerCostItemName__c`
- **Data Type:** TEXT
- **Description:** The name of the learner cost item.

### LearnerCostSummaryId

- **Field API Name:** `LearnerCostSummaryId__c`
- **Data Type:** TEXT
- **Description:** The reference to the learner cost summary that's associated with the learner cost item.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The code used to identify the origin of the learner cost item.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of the learner cost item.
