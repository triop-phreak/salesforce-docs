---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6969b3eaeab15437d052a0cd0d626c278c9ee51b6084f68ce168919df45082d4
title: SearchableObjDataSyncInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/tooling-objects/tooling-api-objects-searchableobjdatasyncinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-searchableobjdatasyncinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f89965f905c0acccb15cabcd48198dc882ceca9202df586eb54dbcdd171d0a8f
products:
  - Industry Solutions
---

# SearchableObjDataSyncInfo

Represents information about the data synchronization for a search object, such as frequency of synchronization, status, and the date and time of the last synchronization. This object is available in API version 58.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

Automotive and Criteria-Based Search and Filter must be enabled.

## Fields

### Description

- **Type**: textarea
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The description of a searchable object data sync information record. Maximum length allowed is 255 characters.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The developer name of the record.

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated metadata object in Metadata API. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsDataSyncActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the data synchronization operation for the search object is active (true) or not (false). This value does not indicate the status of a Data Processing Engine (DPE) definition, but the system job that executes that DPE definition.
- **Default value**: `false`

### LastDataSyncRunDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last date and time at which the data synchronization job ran. This field does not indicate the date and time when the Data Processing Engine (DPE) last ran, but rather when the system job that executes the DPE definition last ran.

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Master label for SearchableObjDataSyncInfo. This internal label doesn’t get translated.

### Metadata

- **Type**: complexvalue
- **Properties**: Create, Nillable, Update
- **Description**: Metadata that defines search criteria configurations. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### ScheduleFrequencyInHours

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The frequency at which the data synchronization job is run to refresh data in the searchable object.

### SearchableObject

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The object that's used for criteria-based search and filter.
- **Possible values**:

  - `VehicleSearchableField`—This value is applicable for Automotive Cloud.
