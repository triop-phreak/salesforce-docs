---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ae1aeb52d5d2bd9beb9f8d6d459d34c8d0580acbff838f3579d83267b4f60b3
title: Software License Use Metric DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-softwarelicenseusemetricdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwarelicenseusemetricdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e613daff6a279a74e420756d3aa92ae47358084e1bfef281ce8ec9c0114b30da
products:
  - Data 360
---
# Software License Use Metric DMO

Stores metrics snapshot for timeseries information to enable tracking asset lifecycle metrics such as usage frequency, reallocations, and activity patterns to inform compliance and optimization decisions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__SoftwareLicenseUseMetricDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SoftwareLicenseUsageId** has a FOREIGNKEY relationship with the [Software License Usage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwarelicenseusagedmo-dmo.md) `Id` field.
- **Product2Id** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ConfigurationItemId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConfigurationItemId](#configurationitemid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DatasourceType](#datasourcetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [MetricDateTime](#metricdatetime)
- [MetricType](#metrictype)
- [MetricValueNbr](#metricvaluenbr)
- [Product2Id](#product2id)
- [SoftwareLicenseUsageId](#softwarelicenseusageid)
- [SwAssetLicenseMetricName](#swassetlicensemetricname)
- [UserId](#userid)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConfigurationItemId

- **Field API Name:** `std__ConfigurationItemId__c`
- **Data Type:** TEXT
- **Description:** CI associated with usage metric record

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DatasourceType

- **Field API Name:** `std__DatasourceType__c`
- **Data Type:** TEXT
- **Description:** source of the usage metric

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the software license usage metrics record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MetricDateTime

- **Field API Name:** `std__MetricDateTime__c`
- **Data Type:** DATETIME
- **Description:** time stamp of the metric

### MetricType

- **Field API Name:** `std__MetricType__c`
- **Data Type:** TEXT
- **Description:** Type of metric like license used, token consumed etc

### MetricValueNbr

- **Field API Name:** `std__MetricValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** Metric Value like 1, 250 etc

### Product2Id

- **Field API Name:** `std__Product2Id__c`
- **Data Type:** TEXT
- **Description:** The product associated with the metric record.

### SoftwareLicenseUsageId

- **Field API Name:** `std__SoftwareLicenseUsageId__c`
- **Data Type:** TEXT
- **Description:** The software license usage associated with the metric record.

### SwAssetLicenseMetricName

- **Field API Name:** `std__SwAssetLicenseMetricName__c`
- **Data Type:** TEXT
- **Description:** User provided name of metric record

### UserId

- **Field API Name:** `std__UserId__c`
- **Data Type:** TEXT
- **Description:** User or employee associated with the usage metric record
