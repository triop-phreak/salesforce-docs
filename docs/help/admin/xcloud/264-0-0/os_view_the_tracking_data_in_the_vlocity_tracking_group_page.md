---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 405b8e0cd92eeecf5354e74118c4c65de643f5276f6827e7ac8a0efd5a847606
title: View the Tracking Data in the Vlocity Tracking Group Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_view_the_tracking_data_in_the_vlocity_tracking_group_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_view_the_tracking_data_in_the_vlocity_tracking_group_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d57a997272333cf588ce866b4ab67a10e10d513df2c57a7533f7d87539d14b77
description: For the managed package runtime, after you have interacted with the example Omniscript and Flexcard, tabs for these components are added to the Vlocity Tracking Group page. On these tabs, you can generate reports of the interaction data being tracked.
products:
  - Omnistudio
release: "264"
---
# View the Tracking Data in the Vlocity Tracking Group Page (Managed Package)

For the managed package runtime, after you have interacted with the example Omniscript and Flexcard, tabs for these components are added to the Vlocity Tracking Group page. On these tabs, you can generate reports of the interaction data being tracked.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Tracking Groups tab.
2. Click **AnalyticsTest** to open the Tracking Group you created previously.
3. Click the DOCUMENTATIONTESTCARD tab and click **Run Report**.
    
    A report appears that looks something like this:
    
    ![The DocumentationTestCard tab has Actions and Activity panes. Under Actions, Show Impressions is enabled and the NavigateActionNewWindow action is listed. Total Clicks is 6 and Action Rate is 54.5%. A bar shows Clicks vs Impressions, and about 54.5% of the bar is highlighted. Under Activity, Impressions is 11, Actions Initiated is 6, and Action Rate is 54.5%. Under Other Info are timestamps for the Newest Record and Oldest Record and Average Load Duration and Average Display Duration in ms.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cardtrackingdata.png)
    
    **View Details** toggles the level of detail in the information panel on the right. Full details are displayed by default.
4. Click the E-COMMERCE BUYFLOW OMNISCRIPT tab and click **Run Report**.
    
    A report appears that looks something like this:
    
    ![The E-Commerce Buyflow OmniScript tab has Steps Completed and Activity panes. Under Steps Completed is a table with Step, Impressions, bars, and Succession Rate columns. The Succession Rate percentage of each bar is highlighted. Under Activity, Impressions is 11, Completions is 7, and Rate is 63.64%. Under Other Info are timestamps for the Newest Record and Oldest Record, Total Records, Cancel Percentage, and Save for Later Percentage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ostrackingdata.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    If some steps are missing, make sure all Omniscript steps have **Step Label** values.
5. Click the eye icon for any step to display details about that step in the right panel.
    
    ![The E-Commerce Buyflow OmniScript tab has Steps Completed and Page Details panes. Under Steps Completed is a table with Step, Impressions, bars, and Succession Rate columns. The Succession Rate percentage of each bar is highlighted. Under Page Details for Review Cart are timestamps for the Newest Record and Oldest Record, Avg time to Load Step and Avg Time Spent on the Step in seconds, and a Next value of 90%.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ostrackingeye.png)
    
    Click the left arrow, **<**, to return to the general information.

What’s next: After you have viewed the tracking data in the Vlocity Tracking Group page, the next step is to [View the Vlocity Tracking Entry Records (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_view_the_vlocity_tracking_entry_records.htm&release=264.0.0&type=5 "For the managed package runtime, you can view tracking data in Vlocity Tracking Entry records by creating a custom tab, filtering the list of records, then copying the Data field contents into a JSON formatter.").