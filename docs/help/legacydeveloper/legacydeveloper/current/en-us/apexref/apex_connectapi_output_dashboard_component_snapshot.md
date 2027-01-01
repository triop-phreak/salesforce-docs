---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 35ea910db7002b6a0a60a127a9e10726b7ecc1079bacb22e8cb25e519a07c661
title: ConnectApi.DashboardComponentSnapshot
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_dashboard_component_snapshot.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dashboard_component_snapshot.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7c91594149efb716f81de9057fa7d04406a323bd73aea32cabe5354ab415c34
description: Represents both dashboard component snapshots and alerts you receive when a dashboard component value crosses a threshold.
---
# ConnectApi.DashboardComponentSnapshot

Represents both dashboard component snapshots and alerts you receive when a dashboard component value crosses a threshold.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| componentId | String | 18-character ID of the dashboard component. | 32.0 |
| componentName | String | The dashboard component name. | 32.0 |
| dashboardBodyText | String | Display this text next to the actor in the feed element.Use this text in place of the default body text. | 32.0 |
| dashboardId | String | 18-character ID of the dashboard. | 32.0 |
| dashboardName | String | The name of the dashboard. | 32.0 |
| fullSizeImageUrl | String | The source URL to retrieve the full-size image of a snapshot. Access this URL with OAuth credentials. | 32.0 |
| lastRefreshDate | Datetime | ISO 8601 date specifying when this dashboard component was last refreshed. | 32.0 |
| lastRefresh​DateDisplayText | String | Display text for the last refresh date, for example, “Last Refreshed on October 31, 2013.” | 32.0 |
| runningUser | [ConnectApi.​UserSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm#apex_connectapi_output_user_summary "User summary.") | The running user of the dashboard at the time the snapshot was posted. This value may be null. Each dashboard has a running user, whose security settings determine which data to display in a dashboard. | 32.0 |
| thumbnailUrl | String | The source URL to retrieve the thumbnail image of a snapshot. Access this URL with OAuth credentials. | 32.0 |

#### See Also

- [ConnectApi.DashboardComponentSnapshotCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dashboard_capability.htm "If a feed element has this capability, it has a dashboard component snapshot. A snapshot is a static image of a dashboard component at a specific point in time.")
- [ConnectApi.DatacloudCompanies](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_company_collection.htm "Lists all companies that were purchased in a specific order, page URLs, and the number of companies in the order.")