---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b51f8b738b17aa5aa959ea85edd8c809a35ea329b06f629a3e0bbbb7084a86ec
title: ConnectApi.DashboardComponentSnapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dashboard-component-snapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dashboard-component-snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a1e44cdf3986c160b91a66faabfe0d8879c8e6107c9b99b5b5d2f44f41942f5
products:
  - Salesforce Platform
---

# ConnectApi.DashboardComponentSnapshot

Represents both dashboard component snapshots and alerts you receive when a dashboard component value crosses a threshold.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`componentId`|String|18-character ID of the dashboard component.|32.0|
|`componentName`|String|The dashboard component name.|32.0|
|`dashboardBodyText`|String|Display this text next to the actor in the feed element.Use this text in place of the default body text.|32.0|
|`dashboardId`|String|18-character ID of the dashboard.|32.0|
|`dashboardName`|String|The name of the dashboard.|32.0|
|`fullSizeImageUrl`|String|The source URL to retrieve the full-size image of a snapshot. Access this URL with OAuth credentials.|32.0|
|`lastRefreshDate`|Datetime|ISO 8601 date specifying when this dashboard component was last refreshed.|32.0|
|`lastRefresh​DateDisplayText`|String|Display text for the last refresh date, for example, “Last Refreshed on October 31, 2013.”|32.0|
|`runningUser`|[`ConnectApi.​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md#connectapiusersummary)|The running user of the dashboard at the time the snapshot was posted. This value may be `null`. Each dashboard has a running user, whose security settings determine which data to display in a dashboard.|32.0|
|`thumbnailUrl`|String|The source URL to retrieve the thumbnail image of a snapshot. Access this URL with OAuth credentials.|32.0|

**See Also**  


-   [ConnectApi.DashboardComponentSnapshotCapability](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-dashboard-capability.md)
-   [ConnectApi.DatacloudCompanies](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-datacloud-company-collection.md)

