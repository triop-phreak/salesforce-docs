---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7840de52330ebdb0dcba505c375a34bc94efed1087a989db8595d8f68170601d
title: ConnectApi.DashboardComponentAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28d798215748d9eceb015f2eb945a2740c93e2202a5dfba6ac4a20944cb0d7e5
products:
  - Salesforce Platform
---

# ConnectApi.DashboardComponentAttachment

Attachments in feed items with type `DashboardSnapshot`.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.DashboardComponentSnapshotCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dashboard-capability.md) is used.

Subclass of [ConnectApi.FeedItemAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`componentId`|String|Component’s 18–character ID.|28.0–31.0|
|`componentName`|String|Name of the component. If no name is saved with the component, returns the localized string, “Untitled Component.”.|28.0–31.0|
|`dashboardBodyText`|String|Text displayed next to the actor in the body of a feed item. This is used instead of the default body text. If no text is specified, and there is no default body text, returns null.|28.0–31.0|
|`dashboardId`|String|Dashboard’s 18–character ID.|28.0–31.0|
|`dashboardName`|String|Name of the dashboard.|28.0–31.0|
|`fullSizeImageUrl`|String|URL of the full-sized dashboard image.|28.0–31.0|
|`lastRefreshDate`|Datetime|ISO8601 date string, for example, 2011-02-25T18:24:31.000Z, specifying when this dashboard was last refreshed.|28.0–31.0|
|`lastRefreshDate​DisplayText`|String|The text of the last refresh date to be displayed, such as, “Last refreshed on October 31, 2011.”|28.0–31.0|
|`runningUser`|[`ConnectApi.​User​Summary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|The user running the dashboard.|28.0–31.0|
|`thumbnailUrl`|String|URL of the thumbnail-sized dashboard image.|28.0–31.0|

