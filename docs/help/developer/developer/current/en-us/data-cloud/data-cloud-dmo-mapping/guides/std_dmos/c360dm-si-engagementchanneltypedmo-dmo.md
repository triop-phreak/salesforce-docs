---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49f854f1352d8efa7c521cbfe92d2b215e49f3704f22361c8901376a348d9038
title: Engagement Channel Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementchanneltypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4672dd17d72aa3eeb5cd9ed364fe1485e30382d9341025a7c28a1b7e96b3d89f
products:
  - Data 360
---
# Engagement Channel Type DMO

A means by which a message can be delivered, for example an email, telephone call, SMS message or TV advertisement

## Object Properties

**Object API Name:** `ssot__EngagementChannelType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CanCaptureConsent](#cancaptureconsent)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelTypeCode](#channeltypecode)
- [ContactPointType](#contactpointtype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDirectActivationChannel](#isdirectactivationchannel)
- [KQ_Id](#kq_id)
- [Name](#name)
- [UsageType](#usagetype)

### CanCaptureConsent

- **Field API Name:** `ssot__CanCaptureConsent__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the can capture consent.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelTypeCode

- **Field API Name:** `ChannelTypeCode__c`
- **Data Type:** TEXT
- **Description:** Code identifying the type of engagement channel.

### ContactPointType

- **Field API Name:** `ssot__ContactPointType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the contact point type.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDirectActivationChannel

- **Field API Name:** `ssot__IsDirectActivationChannel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is direct activation channel.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the usage type.
