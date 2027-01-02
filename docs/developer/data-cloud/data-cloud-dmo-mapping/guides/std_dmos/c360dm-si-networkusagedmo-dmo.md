---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0349af1edb9322dade4ae199a53fdd39d0120e118a777c4e632e50a6cd6a6c37
title: Network Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-networkusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-networkusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09a8b5d03cdf43d5e19d552de96df2c0235f45088087e48bb9cced7e5b82c66d
products:
  - Data 360
---
# Network Usage DMO

## Object Properties

**Object API Name:** `ssot__NetworkUsage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UsageVolumeUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DurationVolumeUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssetId](#assetid)
- [AverageAvailabilityNumber](#averageavailabilitynumber)
- [AverageCallDropRate](#averagecalldroprate)
- [AverageCallSetupSuccessRate](#averagecallsetupsuccessrate)
- [AverageErrorRate](#averageerrorrate)
- [AverageJitterNumber](#averagejitternumber)
- [AverageLatencyNumber](#averagelatencynumber)
- [AverageMeanOpinionScoreNumber](#averagemeanopinionscorenumber)
- [AveragePacketLossNumber](#averagepacketlossnumber)
- [AverageResponseTimeNumber](#averageresponsetimenumber)
- [AverageThroughputDownloadNumber](#averagethroughputdownloadnumber)
- [AverageThroughputUploadNumber](#averagethroughputuploadnumber)
- [AverageTimeToRepairNumber](#averagetimetorepairnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DestinationAddress](#destinationaddress)
- [DurationNumber](#durationnumber)
- [DurationVolumeUOMId](#durationvolumeuomid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AssetId](#kq_assetid)
- [KQ_DurationVolumeUOMId](#kq_durationvolumeuomid)
- [KQ_Id](#kq_id)
- [KQ_UsageVolumeUOMId](#kq_usagevolumeuomid)
- [NetworkActivityType](#networkactivitytype)
- [NetworkLocationName](#networklocationname)
- [NetworkUsageEndDateTime](#networkusageenddatetime)
- [NetworkUsageStartDateTime](#networkusagestartdatetime)
- [ProtocolName](#protocolname)
- [SourceAddress](#sourceaddress)
- [UsageVolumeNumber](#usagevolumenumber)
- [UsageVolumeUOMId](#usagevolumeuomid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record. Maximum size is 15 characters.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Asset record. Maximum size is 15 characters.

### AverageAvailabilityNumber

- **Field API Name:** `ssot__AverageAvailabilityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average availability number. Do not include currency symbols or commas.

### AverageCallDropRate

- **Field API Name:** `ssot__AverageCallDropRate__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average call drop rate. Do not include currency symbols or commas.

### AverageCallSetupSuccessRate

- **Field API Name:** `ssot__AverageCallSetupSuccessRate__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average call setup success rate. Do not include currency symbols or commas.

### AverageErrorRate

- **Field API Name:** `ssot__AverageErrorRate__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average error rate. Do not include currency symbols or commas.

### AverageJitterNumber

- **Field API Name:** `ssot__AverageJitterNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average jitter number. Do not include currency symbols or commas.

### AverageLatencyNumber

- **Field API Name:** `ssot__AverageLatencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average latency number. Do not include currency symbols or commas.

### AverageMeanOpinionScoreNumber

- **Field API Name:** `ssot__AverageMeanOpinionScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average mean opinion score number. Do not include currency symbols or commas.

### AveragePacketLossNumber

- **Field API Name:** `ssot__AveragePacketLossNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average packet loss number. Do not include currency symbols or commas.

### AverageResponseTimeNumber

- **Field API Name:** `ssot__AverageResponseTimeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average response time number. Do not include currency symbols or commas.

### AverageThroughputDownloadNumber

- **Field API Name:** `ssot__AverageThroughputDownloadNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average throughput download number. Do not include currency symbols or commas.

### AverageThroughputUploadNumber

- **Field API Name:** `ssot__AverageThroughputUploadNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average throughput upload number. Do not include currency symbols or commas.

### AverageTimeToRepairNumber

- **Field API Name:** `ssot__AverageTimeToRepairNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the average time to repair number. Do not include currency symbols or commas.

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

### DestinationAddress

- **Field API Name:** `ssot__DestinationAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the destination address.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the network usage.

### DurationVolumeUOMId

- **Field API Name:** `ssot__DurationVolumeUOMId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. NetworkUsages is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this NetworkUsage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_DurationVolumeUOMId

- **Field API Name:** `KQ_DurationVolumeUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DurationVolumeUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UsageVolumeUOMId

- **Field API Name:** `KQ_UsageVolumeUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UsageVolumeUOMId

### NetworkActivityType

- **Field API Name:** `ssot__NetworkActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of network usage. Maximum size is 15 characters.

### NetworkLocationName

- **Field API Name:** `ssot__NetworkLocationName__c`
- **Data Type:** TEXT
- **Description:** The name of the network location for the network usage. Maximum size is 255 characters.

### NetworkUsageEndDateTime

- **Field API Name:** `ssot__NetworkUsageEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the network usage end date time.

### NetworkUsageStartDateTime

- **Field API Name:** `ssot__NetworkUsageStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the network usage start date time.

### ProtocolName

- **Field API Name:** `ssot__ProtocolName__c`
- **Data Type:** TEXT
- **Description:** The name of the protocol for the network usage. Maximum size is 255 characters.

### SourceAddress

- **Field API Name:** `ssot__SourceAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source address.

### UsageVolumeNumber

- **Field API Name:** `ssot__UsageVolumeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the usage volume number. Do not include currency symbols or commas.

### UsageVolumeUOMId

- **Field API Name:** `ssot__UsageVolumeUOMId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. NetworkUsages is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.
