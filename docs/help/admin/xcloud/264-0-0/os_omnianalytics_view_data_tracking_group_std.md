---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ce330d14387e00a5ceccd180fecac2db2f14c2f5803769578f7d973a6fd8008
title: View Tracked Data in the Tracking Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnianalytics_view_data_tracking_group_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_view_data_tracking_group_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 420fe83a510a6e071f99f02f1f2ce60c6348840298a46d0452e99cb649c4b13e
description: After you add tracked components to a Lightning App page, you generate and view reports of the tracked data in the tabs for these components on the Tracking Group page.
products:
  - Omnistudio
release: "264"
---
# View Tracked Data in the Tracking Group

After you add tracked components to a Lightning App page, you generate and view reports of the tracked data in the tabs for these components on the Tracking Group page.

1. From Setup, in the Quick Find box, enter omni.
2. Expand **OmniAnalytics** and click **Tracking Groups**.
3. Click **AnalyticsTest**.
    
    The Tracking Group that you created opens.
4. Click the **Ecommerce Buyflow Omniscript** tab and click **Run Report**.
    
    A dashboard similar to this appears:
    
    ![The E-Commerce Buyflow Omniscript tab has Steps Completed and Activity panes. Under Steps Completed is a table with Step, Impressions, bars, and Succession Rate columns. The Succession Rate percentage of each bar is highlighted. Under Activity, Impressions is 11, Completions is 7, and Rate is 63.64%. Under Other Info are timestamps for the Newest Record and Oldest Record, Total Records, Cancel Percentage, and Save for Later Percentage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/ostrackingdata.png)
    
    Analytics report data is updated at 30-minute intervals.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
    
    Important
    
    If some steps are missing, make sure all Omniscript steps have Step Label values.
5. Click the eye icon, ![Tracking Group report eye icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/ostrackingdataeye.png), for any step to display details about that step in the right panel.
    
    ![The E-Commerce Buyflow Omniscript tab has Steps Completed and Page Details panes. Under Steps Completed is a table with Step, Impressions, bars, and Succession Rate columns. The Succession Rate percentage of each bar is highlighted. Under Page Details for Review Cart are timestamps for the Newest Record and Oldest Record, Avg time to Load Step and Avg Time Spent on the Step in seconds, and a Next value of 90%.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/ostrackingeye.png)
    
    To return to the general information, click **<**.
6. Click the **DocumentationTestCard** tab and click **Run Report**. A report appears that’s similar to the Omniscript report.

If you don't see report data after 30 minutes, make sure that:

- All Omniscript Step components have Step Label values.
- The Omniscript Setup and each Step component have all Messaging Framework boxes checked: Window postMessage, Pub/Sub, and Session Storage.
- The Omniscript or Flexcard is active.
- If the Omniscript or Flexcard was originally downloaded from an Omnistudio for Vlocity org, you’ve clicked the dropdown in the designer next to Edit or Help and selected Deploy Standard Runtime Compatible LWC.
- An activated Lightning App Page includes the Omniscript or Flexcard standard component, which references the Omniscript or Flexcard, and has Enable Omnistudio Analytics checked.