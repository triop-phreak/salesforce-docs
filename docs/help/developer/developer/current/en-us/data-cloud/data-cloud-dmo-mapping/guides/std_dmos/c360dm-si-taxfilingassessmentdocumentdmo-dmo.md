---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f767e24e74d6e47948fc995e9293c079afa314f458b452a8785d04525e622ff
title: Tax Filing Assessment Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxfilingassessmentdocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingassessmentdocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16660d02ffdd2ed19a73e9e4c18ed977957550eb796914e826c0ed9bdce5e19f
products:
  - Data 360
---
# Tax Filing Assessment Document DMO

Junction entity linking a tax filing assessment to the documents that support or comprise it, supporting many-to-many association between assessments and documents.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxFilingAssessmentDocument_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxFilingAssessmentId** has a FOREIGNKEY relationship with the [Tax Filing Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingassessmentdmo-dmo.md) `Id` field.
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
- [TaxFilingAssessmentId](#taxfilingassessmentid)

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
- **Description:** The unique identifier for this tax filing assessment to document association record.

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
- **Description:** The tax document being associated with the tax filing assessment. This field is always populated.

### TaxFilingAssessmentId

- **Field API Name:** `TaxFilingAssessmentId__c`
- **Data Type:** TEXT
- **Description:** The tax filing assessment associated with this document. This field is populated when the document relates to an authority-issued assessment.
