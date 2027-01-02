---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0807a0fa224da4367c32523d717ad7f28119944800c731f0a0a4fb0ba5416b6a
title: Staged Sftwr License Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stagedsftwrlicenseusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stagedsftwrlicenseusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c0dceea3452c0fcfeb44673fa14d7b3662be821d4c86d95ccc8f2fa60c4ce25
products:
  - Data 360
---
# Staged Sftwr License Usage DMO

Staging table for ISV partners to push software license usage data discovered by their systems, including usage metrics.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__StagedSftwrLicenseUsageDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [AllocatedDate](#allocateddate)
- [AllocatedToIdentifier](#allocatedtoidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiscoverySourceType](#discoverysourcetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsProcessed](#isprocessed)
- [LastUsedDate](#lastuseddate)
- [LicenseExternalIdentifier](#licenseexternalidentifier)
- [LicenseKey](#licensekey)
- [MetricDatasourceType](#metricdatasourcetype)
- [MetricDateTime](#metricdatetime)
- [MetricName](#metricname)
- [MetricType](#metrictype)
- [MetricValueNbr](#metricvaluenbr)
- [RevokedDate](#revokeddate)
- [SoftwareEditionName](#softwareeditionname)
- [SoftwareManufacturerName](#softwaremanufacturername)
- [SoftwareName](#softwarename)
- [SoftwarePublisherName](#softwarepublishername)
- [SoftwareVersionName](#softwareversionname)
- [Status](#status)
- [UsageExternalIdentifier](#usageexternalidentifier)
- [UsedByIdentifier](#usedbyidentifier)

### AllocatedDate

- **Field API Name:** `std__AllocatedDate__c`
- **Data Type:** DATETIME
- **Description:** Identifies the date when the software license was allocated to the user or device.

### AllocatedToIdentifier

- **Field API Name:** `std__AllocatedToIdentifier__c`
- **Data Type:** TEXT
- **Description:** Tracks the identification criteria, such as a username, email, device name, or IP address, to which the license is assigned.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `std__CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Required. Time stamp when the data was synced to data cloud

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscoverySourceType

- **Field API Name:** `std__DiscoverySourceType__c`
- **Data Type:** TEXT
- **Description:** Indicates the external inventory application or system ID used to discover the active software instance.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Required. Stores the unique identifier of the staged software license usage record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsProcessed

- **Field API Name:** `std__IsProcessed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether a later Data Cloud process has already handled the staged row.

### LastUsedDate

- **Field API Name:** `std__LastUsedDate__c`
- **Data Type:** DATETIME
- **Description:** Identifies the date when the software asset was most recently used.

### LicenseExternalIdentifier

- **Field API Name:** `std__LicenseExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Required. Links the usage record to the unique identifier of the license contract in the external source system.

### LicenseKey

- **Field API Name:** `std__LicenseKey__c`
- **Data Type:** TEXT
- **Description:** Stores the alphanumeric activation key or token associated with the software asset.

### MetricDatasourceType

- **Field API Name:** `std__MetricDatasourceType__c`
- **Data Type:** TEXT
- **Description:** Identifies the date and timestamp when the usage metric was generated.

### MetricDateTime

- **Field API Name:** `std__MetricDateTime__c`
- **Data Type:** DATETIME
- **Description:** Stores the user-provided name of the software license usage metric record.

### MetricName

- **Field API Name:** `std__MetricName__c`
- **Data Type:** TEXT
- **Description:** Stores the user-provided name of the software license usage metric record.

### MetricType

- **Field API Name:** `std__MetricType__c`
- **Data Type:** TEXT
- **Description:** Indicates the classification category of the metric, such as licenses used or tokens consumed.

### MetricValueNbr

- **Field API Name:** `std__MetricValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Tracks the quantitative value or numerical count measured for the software usage metric.

### RevokedDate

- **Field API Name:** `std__RevokedDate__c`
- **Data Type:** DATETIME
- **Description:** Identifies the date when the software asset license was revoked or deallocated.

### SoftwareEditionName

- **Field API Name:** `std__SoftwareEditionName__c`
- **Data Type:** TEXT
- **Description:** Indicates the tier or edition name of the software product.

### SoftwareManufacturerName

- **Field API Name:** `std__SoftwareManufacturerName__c`
- **Data Type:** TEXT
- **Description:** Indicates the name of the company that manufactured the software product.

### SoftwareName

- **Field API Name:** `std__SoftwareName__c`
- **Data Type:** TEXT
- **Description:** Indicates the product name of the software asset.

### SoftwarePublisherName

- **Field API Name:** `std__SoftwarePublisherName__c`
- **Data Type:** TEXT
- **Description:** Field to store the software publisher name.

### SoftwareVersionName

- **Field API Name:** `std__SoftwareVersionName__c`
- **Data Type:** TEXT
- **Description:** Indicates the version number or release name of the software product.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** Indicates the current operational state of the software asset license.

### UsageExternalIdentifier

- **Field API Name:** `std__UsageExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Required. Stores the unique identifier of the usage record in the external source system.

### UsedByIdentifier

- **Field API Name:** `std__UsedByIdentifier__c`
- **Data Type:** TEXT
- **Description:** Tracks the identified entity, such as a username, email, device name, or IP address, discovered to be using the software license.
