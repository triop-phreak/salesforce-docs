---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50c7f3f0533f7545c7644220c29ff12cb36dcc05be7df22c47ee28c1fa6fdee4
title: Report Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/reporttypes/analytics-api-reporttypes-reference-resource.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e8b32df5fd413d7eb53c65c9a84112b3773e83ff855f83a67926da525feb4bd
products:
  - CRM Analytics
---

# Report Types

Use the Report Types API to get information about what report types are available in your org. The Report Types API is available in API version 39.0 and later.

Resources for the Report Types API are available at `/services/data/<latest API version>/analytics/report-types`. You can query each resource with an `HTTP` method.

**note:** You can use either `report-types` or `reportTypes` when referring to a report type resource. The two are equivalent.

|Resource|Supported HTTP Method|Description|
|--------|---------------------|-----------|
|[Report Type List](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-list.md) `/services/data/<latest API version>/analytics/report-types`|`GET`|Returns a list of available report types.|
|[Report Type](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-reporttype.md) `/services/data/<latest API version>/analytics/report-types/<type>`|`GET`|Returns metadata about a specified report type.|
|[Recently Created Reports](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-recently-created.md) `/services/data/<latest API version>/analytics/report-types/<report-type-API-name>/recent-reports`|`GET`|Returns a list of recently created reports for a specific report type.|
|[Recently Used Report Types](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-recently-used.md) `/services/data/<latest API version>/analytics/report-types/recent/by-user`|`GET`|Returns a list of report types used by reports recently created by the current user.|
|[Hide and Unhide Report Types](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-hide-unhide.md) `/services/data/<latest API version>/analytics/reports/show-hide-report_type`|`PATCH`|Sets the `hidden` parameter to `true` or `false` for a specific report type.|

-   **[Report Type List](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-list.md)**  


    Return a list of report types.

-   **[Report Type](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-reporttype.md)**  


    Return metadata about a report type.

-   **[Recently Used Report Types](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-recently-used.md)**  


    Get the list of report types used in the 50 reports most recently created by the current user.

-   **[Recently Created Reports](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-recently-created.md)**  


    Get the list of recently created reports for a particular report type for the current user or any other users.

-   **[Hide and Unhide Report Types](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-reporttypes-reference-hide-unhide.md)**  


    Update hidden state of report types (`PATCH`).


