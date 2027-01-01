---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ec744c96ee2482c2891b51af839ca412ce1902ac989ac9d19ff37d091387242
title: Control Who Sees What in an App with Asset Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_help_asset_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_help_asset_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d42d78be121e81a1378c5247d673ae94266229f2558e9e7f69677c940fdabfa3
description: App Managers and Editors can use the Asset Visibility feature to control the visibility of select assets. Asset visibility is limited for users that are assigned ‘Viewer’ sharing access. Assets remain visible to app Managers and Editors regardless of the asset’s status.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Control Who Sees What in an App with Asset Visibility

App Managers and Editors can use the Asset Visibility feature to control the visibility of select assets. Asset visibility is limited for users that are assigned ‘Viewer’ sharing access. Assets remain visible to app Managers and Editors regardless of the asset’s status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

This feature isn't a security control. Hiding an asset removes it from the UI only. All data related to the asset is still accessible. For more information on security controls, see [Set Up Dataset Security to Control Access to Rows](https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_row_level.htm&language=en_US).

1. Hide an asset in an app.
    1. Open the app and locate the asset to update.
    2. Click the row level action dropdown menu.
    3. Change the asset’s visibility by clicking **Hide**.
        
        ![Hiding an asset in an app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_asset_hide.png)
        
        Hidden assets display a transparent state giving app managers an at-a-glance view of an asset’s status. Asset status is also available in the asset tooltip.
        
        ![Viewing an assets visibility status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_asset_status.png)
2. Show an asset in an app.
    1. Open the app and locate the asset to update.
    2. Click the row level action dropdown menu.
    3. Change the asset’s visibility to visible by clicking **Show**.

As an app manager, the asset visibility settings go beyond the shared app and impact other areas of CRM Analytics for app members with Viewer status. Consider the following before updating asset status.

Analytics Studio

- Hidden assets aren’t available in CRM Analytics Home, which includes Recent Dashboards, Favorites, Created by Me, Shared with Me
- Hidden assets can’t be browsed, seen in All Items, or any other list
- Hidden assets don’t appear in a search’s Recents listing
- Hidden assets don’t appear in search results, including pop-over and the full search results page
- URLs associated with a hidden dashboard or lens are blocked
- Users can access hidden dashboards that are embedded (included in a Salesforce page or report)
- If the dashboard is embedded users can add items from a hidden dashboard to a watchlist
- Users receive a “Resource not found” error while navigating to a hidden source dashboard from watchlist or notification
- Users can define notifications and subscriptions using items from a hidden dashboard that’s embedded

Analytics Tab

- Hidden assets aren’t available in Recents
- Hidden assets don’t appear in a search’s most recently used (MRU) pop-over
- Access is blocked to hidden assets in Salesforce global search results, including pop-over and the full search results page

CRM Analytics Mobile

- Hidden assets aren’t accessible at all for users with Viewer status

Salesforce Mobile

- Users can access hidden dashboards that are embedded in a Salesforce page

Asset Types

- Asset visibility can be managed for datasets, lenses, and dashboards