---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df6491d004c699d00642d609c86b78390e4b728f94c7e13e8a11d4bff24cb3ff
title: Outreach Source Code DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-outreachsourcecodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outreachsourcecodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7587c9875eef77290f0c68f28a101c7e6a1eff525f859cd9611741ea4f0a95e2
products:
  - Data 360
---
# Outreach Source Code DMO

## Object Properties

**Object API Name:** `ssot__OutreachSourceCode__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AudienceCount](#audiencecount)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OutreachSourceStatus](#outreachsourcestatus)
- [SourceCodeText](#sourcecodetext)
- [UsageType](#usagetype)

### AudienceCount

- **Field API Name:** `ssot__AudienceCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of person accounts, contacts and buisinesses in this audience.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The parent campaign associated with this source code.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the source code.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OutreachSourceCode record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the source code.

### OutreachSourceStatus

- **Field API Name:** `ssot__OutreachSourceStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates the status of the source code.

### SourceCodeText

- **Field API Name:** `ssot__SourceCodeText__c`
- **Data Type:** TEXT
- **Description:** The unique source code.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The usage of the outreach source code.
