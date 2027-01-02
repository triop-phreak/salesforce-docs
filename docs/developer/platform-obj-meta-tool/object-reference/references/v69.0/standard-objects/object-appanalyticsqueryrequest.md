---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23910362f28e7b0773979e2bd96d1845118be0255060b39696d2184d887cbec5
title: AppAnalyticsQueryRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appanalyticsqueryrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appanalyticsqueryrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc9f779cbbcef08037e24af8d5035d2c83bd9736c2f810dc0c3ae5356830bb81
products:
  - Salesforce Platform
---

# AppAnalyticsQueryRequest

Represents a request for AppExchange App Analytics data.

AppExchange App Analytics is available for packages that passed security review and are registered to a License Management App (LMA). Usage data is provided as package usage logs, as month-based package usage summaries, or as point-in-time subscriber snapshots. Usage logs, monthly usage summaries, and subscriber snapshots are downloadable comma-separated value (.csv) files. For information on how to optimize your use of App Analytics, see [AppExchange App Analytics Best Practices](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/app_analytics_best_practices.htm).

**note:** Usage data from [Government Cloud and Government Cloud Plus](https://www.salesforce.com/solutions/industries/government1/products/government-cloud/) orgs isn’t available in App Analytics.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- See [Get Started with AppExchange App Analytics](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/app_analytics_intro_2gp.htm) in the Second-Generation Managed Packaging Developer Guide.

## Fields

### AvailableBefore

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 55.0

### AvailableSince

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** An optional value used to limit the requested results file to data newly arrived in the data lake after the specified date and time. This field is always transferred in the Coordinated Universal Time (UTC) time zone. Use the `AvailableSince` field as part of your catch-up query strategy.

`AvailableSince` must be later than `StartTime` and `EndTime`, if specified. `AvailableSince` must be earlier than now. A query must include `StartTime`,`AvailableSince`, or both.

For example, to schedule a catch-up query on `2021-04-03T18:00:00Z` for this date range:

- `StartTime=2021-03-29T00:00:00Z`
- `EndTime=2021-03-30T00:00:00Z`

Valid `AvailableSince` values range from `2021-03-30T00:00:00Z to 2021-04-03T18:00:00Z`.

For more information on `AvailableSince` and catch-up queries, read [AppExchange App Analytics Best Practices](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/app_analytics_best_practices.htm).

### DataType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of usage data being requested. Valid values include:
- **Possible values:**
  - **PackageUsageLog** — PackageUsageLog
  - **PackageUsageSummary** — PackageUsageSummary
  - **SubscriberSnapshot** — SubscriberSnapshot

  **note:** In Summer ’20, we changed the enum names from `CustomObjectUsageSummary` and `CustomObjectUsageLog` to `PackageUsageSummary` and `PackageUsageLog`.

If you wrote integrations using `CustomObjectUsageSummary` or `CustomObjectUsageLog`, they continue to work only with v47 and earlier. After you upgrade to v48, you must update the `DataType` to `PackageUsageSummary` and `PackageUsageLog`.

### DeliveryConfigId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Relationship name:** DeliveryConfig
- **Relationship type:** relationship
- **Refers to:** AppAnalyticsDeliveryConfig

### DownloadExpirationTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time when the download URL is no longer valid. The expiration time is 60 minutes after the query is completed.

### DownloadSize

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The size of the AppExchange App Analytics results file available for download, in bytes.

### DownloadUrl

- **Type:** textarea
- **Properties:** Nillable
- **Description:** URL that the user can download data from. Populated after the request is completed. This URL expires and is removed after the expiration time is reached.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Enter end time in format yyyy-MM-ddTHH:mm:ss.

Example:

2019-04-15T12:00:00

For Package Usage Summaries, we recommend that StartTime corresponds to midnight UTC at beginning of the desired month and EndTime corresponds to midnight UTC at the beginning of the following month.

For example, to retrieve the Package Usage Summary for December 2024 specify:

- `StartTime=2024-12-01T00:00:00Z `
- ` EndTime=2025-01-01T00:00:00Z`

### ErrorMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Stores error message text that results from this query.

### FileCompression

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The file compression format of your requested results file. `FileCompression` and `FileType` must align. If `FileType` is `csv`, `FileCompression` defaults to `none` and can be `none` or `gzip`. If `FileType` is `parquet`, `FileCompression` is `snappy` by default and can be `snappy`, `gzip`, or `none`.

Valid values include:
- **Possible values:**
  - **gzip** — gzip
  - **snappy** — snappy
  - **none** — none

### FileType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The data format of your requested results file. The default is `csv`. `FileCompression` and `FileType` must align. If `FileType` is `csv`, `FileCompression` defaults to `none` and can be `none` or `gzip`. If `FileType` is `parquet`, `FileCompression` is `snappy` by default and can be `snappy`, `gzip`, or `none`.

Valid values include:
- **Possible values:**
  - **csv** — csv
  - **parquet** — parquet

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated name of the App Analytics query request.

### OrganizationIds

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Optional. Enter up to 16 comma-separated org IDs without spaces between IDs. Or enter up to 15 comma-separated org IDs with spaces between the IDs.

To request data for all the orgs the package is installed in, leave the field blank.

### PackageIds

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Optional. Enter up to 16 comma-separated package IDs without spaces between IDs. Or enter up to 15 comma-separated package IDs with spaces between the IDs. Use the subscriber package ID that begins with `033`. To retrieve a list of your second-generation managed package IDs, run `sf package list --verbose` in Salesforce CLI.

To request data on all packages registered to this License Management App, leave the field blank.

### QuerySubmittedTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The date and time that the App Analytics query request was received for processing, in Coordinated Universal Time (UTC). `QuerySubmittedTime` is read only.

### RequestState

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the query request.
- **Possible values:**
  - **New** — New
  - **Pending** — Pending
  - **Complete** — Complete
  - **Expired** — Expired
  - **Failed** — Failed
  - **NoData** — NoData

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Enter start time in format yyyy-MM-ddTHH:mm:ss. All App Analytics query requests must include `StartTime` or `AvailableSince` or both.

Example:

2019-04-14T12:00:00

For Package Usage Summaries, we recommend that StartTime corresponds to midnight UTC at beginning of the desired month and EndTime corresponds to midnight UTC at the beginning of the following month.

For example, to retrieve the Package Usage Summary for December 2024 specify:

- `StartTime=2024-12-01T00:00:00Z `
- ` EndTime=2025-01-01T00:00:00Z`

### Version

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

## Usage

To request usage data, log in to the License Management Org (LMO) that your package is registered to, and initiate the API request from the LMO. In a 24-hour period, you can download a maximum 20 GB of AppExchange App Analytics data.

See [Download Package Usage Logs, Package Usage Summaries, and Subscriber Snapshots](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/app_analytics_download_mp_logs.htm) in the Second Generation Managed Packaging Developer Guide.

If requests to view package usage log or subscriber snapshot data are inactive for 90 days, we reserve the right to stop collecting this data. To resume data collection, log a support case in the [Salesforce Partner Community](https://partners.salesforce.com). For product, specify **Partner Programs & Benefits**. For topic, specify **ISV Technology Request**.

