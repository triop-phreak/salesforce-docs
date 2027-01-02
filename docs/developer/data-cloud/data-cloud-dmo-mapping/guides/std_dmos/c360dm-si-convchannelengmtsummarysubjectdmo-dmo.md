---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08443c6049faf602ec8400a855a1c39afaf6c173f2cb235f2b48eafafad7d015
title: Conv Channel Engagement Summary Subject DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-convchannelengmtsummarysubjectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convchannelengmtsummarysubjectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 093bb876a89f17687f02b8bff39642fb1ff5c243c876ee6a70fb6790938c80c4
products:
  - Data 360
---
# Conv Channel Engagement Summary Subject DMO

## Object Properties

**Object API Name:** `ssot__ConvChannelEngmtSummarySubject__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubjectId** has a FOREIGNKEY relationship with the [Subject DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-subjectdmo-dmo.md) `Id` field.
- **ConvChannelEngmtSummaryId** has a FOREIGNKEY relationship with the [Conv Channel Engagement Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convchannelengagementsummarydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConvChannelEngmtSummaryId](#convchannelengmtsummaryid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConvChannelEngmtSummaryId](#kq_convchannelengmtsummaryid)
- [KQ_Id](#kq_id)
- [KQ_SubjectId](#kq_subjectid)
- [SubjectDescription](#subjectdescription)
- [SubjectId](#subjectid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConvChannelEngmtSummaryId

- **Field API Name:** `ssot__ConvChannelEngmtSummaryId__c`
- **Data Type:** TEXT
- **Description:** Required. This is a One to One (1:1) relationship field. ConvChannelEngmttSummarySubjects is the relationship name and Conv Channel Engagement Summary is the referenced object. Maximum size is 15 characters.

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
- **Description:** Required. A unique, system-generated identifier for this ConvChannelEngmtSummarySubject record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ConvChannelEngmtSummaryId

- **Field API Name:** `KQ_ConvChannelEngmtSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvChannelEngmtSummaryId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### SubjectDescription

- **Field API Name:** `ssot__SubjectDescription__c`
- **Data Type:** TEXT
- **Description:** The topics/subjects discussed in Interaction. Example values include Mergers and Acquisitions Advisory, Debt Capital Markets, Equity Capital Markets.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** The topics/subjects discussed in Interaction. Example values include Mergers and Acquisitions Advisory, Debt Capital Markets, Equity Capital Markets.
