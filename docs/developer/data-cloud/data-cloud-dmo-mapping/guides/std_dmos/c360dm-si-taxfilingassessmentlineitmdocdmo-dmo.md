---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd5ddf85e51dac0ca51b226a599525a69c7c5fa0e4a9a05e7272b1fbaa3bc62c
title: Tax Filing Assessment Line Itm Doc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxfilingassessmentlineitmdocdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingassessmentlineitmdocdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44eab93339ed7acad2741afa1f38a503dd37391993c2ce830f3fc920af3b63de
products:
  - Data 360
---
# Tax Filing Assessment Line Itm Doc DMO

Junction entity linking a tax filing line item assessment to the documents that evidence a per-line authority adjustment, supporting many-to-many association between line-item assessments and documents.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxFilingAssessmentLineItmDoc_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxFilingAssessmentLineItemId** has a FOREIGNKEY relationship with the [Tax Filing Assessment Line Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingassessmentlineitemdmo-dmo.md) `Id` field.
- **TaxDocumentId** has a FOREIGNKEY relationship with the [Tax Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdocumentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [TaxDocumentId](#taxdocumentid)
- [TaxFilingAssessmentLineItemId](#taxfilingassessmentlineitemid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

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
- **Description:** The unique identifier for this tax filing line item assessment to document association record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### TaxDocumentId

- **Field API Name:** `TaxDocumentId__c`
- **Data Type:** TEXT
- **Description:** The tax document being associated with the tax filing line item assessment. This field is always populated.

### TaxFilingAssessmentLineItemId

- **Field API Name:** `TaxFilingAssessmentLineItemId__c`
- **Data Type:** TEXT
- **Description:** The tax filing line item assessment associated with this document. This field is populated when the document provides evidence for a per-line authority adjustment.
