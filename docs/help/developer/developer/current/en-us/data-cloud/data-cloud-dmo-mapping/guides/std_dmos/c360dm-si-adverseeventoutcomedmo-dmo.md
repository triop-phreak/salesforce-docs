---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6db666990d0cdea852e0ed51fedbd20a5d9de0521085559e8a971aa349a60cd1
title: Adverse Event Outcome DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventoutcomedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventoutcomedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bbc73bb9e68f70a68765232548aa74ad9f5b5cd6c8feb67a146ab57a9052a3c
products:
  - Data 360
---
# Adverse Event Outcome DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventOutcome__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OutcomeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.
- **OutcomeCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [AdverseEventId](#adverseeventid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AdverseEventId](#kq_adverseeventid)
- [KQ_Id](#kq_id)
- [KQ_OutcomeCodeId](#kq_outcomecodeid)
- [OutcomeCodeId](#outcomecodeid)
- [OutcomeCodeObject](#outcomecodeobject)

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The Id of the Adverse Event associated with the Adverse Event Outcome.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AdverseEventOutcome record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AdverseEventId

- **Field API Name:** `KQ_AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdverseEventId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OutcomeCodeId

- **Field API Name:** `KQ_OutcomeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutcomeCodeId

### OutcomeCodeId

- **Field API Name:** `ssot__OutcomeCodeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the code for the Adverse Event Outcome.

### OutcomeCodeObject

- **Field API Name:** `ssot__OutcomeCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Outcome Code field record for the Adverse Event Outcome.
