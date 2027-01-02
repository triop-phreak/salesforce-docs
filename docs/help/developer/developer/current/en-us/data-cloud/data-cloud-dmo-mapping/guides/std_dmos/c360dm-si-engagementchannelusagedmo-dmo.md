---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8a506c80cde2e8446a96ac9699b1ad7441ba7a3f5afd7ac871f3d6fee71b06f
title: Engagement Channel Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementchannelusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e94090fed799a06b8059f59f78e59dbdd130488c51e9391f829892bcf06a0478
products:
  - Data 360
---
# Engagement Channel Usage DMO

## Object Properties

**Object API Name:** `ssot__EngagementChannelUsage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementChannelId** has a FOREIGNKEY relationship with the [Engagement Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentType](#consenttype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeploymentStatus](#deploymentstatus)
- [DeploymentType](#deploymenttype)
- [EngagementChannelId](#engagementchannelid)
- [ErrorReasonType](#errorreasontype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementChannelId](#kq_engagementchannelid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentType

- **Field API Name:** `ssot__ConsentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the consent type.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeploymentStatus

- **Field API Name:** `ssot__DeploymentStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the deployment status.

### DeploymentType

- **Field API Name:** `ssot__DeploymentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the deployment type.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ErrorReasonType

- **Field API Name:** `ssot__ErrorReasonType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the error reason type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementChannelId

- **Field API Name:** `KQ_EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
