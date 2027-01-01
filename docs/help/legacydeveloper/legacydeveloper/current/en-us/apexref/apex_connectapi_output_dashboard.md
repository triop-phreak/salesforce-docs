---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7a96e662483f39309d792bcade118f5f8dea081053cb2c726385cdc1770606f9
title: ConnectApi.DashboardComponentAttachment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_dashboard.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dashboard.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab22c17b3d7389790096bb6dd3e22436158ec8128142125398cd5612494fb04b
description: Attachments in feed items with type DashboardSnapshot.
---
# ConnectApi.DashboardComponentAttachment

Attachments in feed items with type DashboardSnapshot.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.DashboardComponentSnapshotCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dashboard_capability.htm "If a feed element has this capability, it has a dashboard component snapshot. A snapshot is a static image of a dashboard component at a specific point in time.") is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_item_attachment.htm "Feed item attachment.").

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| componentId | String | Component’s 18–character ID. | 28.0–31.0 |
| componentName | String | Name of the component. If no name is saved with the component, returns the localized string, “Untitled Component.”. | 28.0–31.0 |
| dashboardBodyText | String | Text displayed next to the actor in the body of a feed item. This is used instead of the default body text. If no text is specified, and there is no default body text, returns null. | 28.0–31.0 |
| dashboardId | String | Dashboard’s 18–character ID. | 28.0–31.0 |
| dashboardName | String | Name of the dashboard. | 28.0–31.0 |
| fullSizeImageUrl | String | URL of the full-sized dashboard image. | 28.0–31.0 |
| lastRefreshDate | Datetime | ISO8601 date string, for example, 2011-02-25T18:24:31.000Z, specifying when this dashboard was last refreshed. | 28.0–31.0 |
| lastRefreshDate​DisplayText | String | The text of the last refresh date to be displayed, such as, “Last refreshed on October 31, 2011.” | 28.0–31.0 |
| runningUser | [ConnectApi.​User​Summary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_summary.htm "User summary.") | The user running the dashboard. | 28.0–31.0 |
| thumbnailUrl | String | URL of the thumbnail-sized dashboard image. | 28.0–31.0 |