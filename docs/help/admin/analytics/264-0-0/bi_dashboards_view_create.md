---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa165c10769e77e6ca5e2fc2053bc3f0ed84bd675e5d92d3ef70cbef5a7e1e82
title: Save Your Filtered View of a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboards_view_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_view_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acea5542753146754c91d7d38f7eac85902def356de6f0ce7f0bfb3d08b21339
description: No need to reselect the filters every time you open a dashboard because you don’t have permission to save the selections permanently. Change the filters and save your own view. Only you can see your views—other users still see the original dashboards.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Save Your Filtered View of a Dashboard

No need to reselect the filters every time you open a dashboard because you don’t have permission to save the selections permanently. Change the filters and save your own view. Only you can see your views—other users still see the original dashboards.

You can create up to 10 views per dashboard and choose one as the default that shows when you open the dashboard. All your saved views are listed in the view menu.

![Two view names appear under LOAD VIEW in the view actions menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_charts_view_actions.png)

1. To create a view, open the dashboard in view mode, make your selections, and click **Save View**.
    
    The saved view includes all selections that you made to the current page in list, toggle, range, date, chart, compare table, and global filter widgets.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note In the CRM Analytics mobile app, you can access saved dashboard views, toggle between saved views, and share links to different views, but managing and saving views aren’t supported.
2. To remove your changes to a dashboard or view, including selections, click ![Return to Initial View button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_button_Return_To_Initial_View.png).
    
    When you open a view and change a selection, an asterisk appears next to the view name to indicate that it’s been modified. When you change a selection while viewing a dashboard without a view, Modified appears. In either case, you can save the current selections as a new view or overwrite an existing one.
3. To remove the view applied to a dashboard so you can view the original dashboard, click **Clear View** in the view menu.
4. To set your default view or delete a view, click **Manage Views**.
5. To share your view with others, open the view and select **Share** | **Get URL**.
    
    When users open the link, they see your view of the dashboard. If they want, they can save it as one of their own views.

- **[Considerations When Opening a Dashboard View](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_views.htm&release=264.0.0&type=5)**  
    There are special cases when a view doesn’t open or isn’t applied completely.