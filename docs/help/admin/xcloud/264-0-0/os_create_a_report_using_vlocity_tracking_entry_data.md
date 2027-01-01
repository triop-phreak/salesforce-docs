---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 162de8eb7447a19ed26d20b8e20c6923a91177945a2755b0c2fe4af695484bd3
title: Create a Report Using Vlocity Tracking Entry Data (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_report_using_vlocity_tracking_entry_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_report_using_vlocity_tracking_entry_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65c578d3075c20a908fdb3b5ef298c2b188caeaf6d6cc21b43fa5447b396493e
description: For the managed package runtime, you can create a report of Vlocity Tracking Entry record data and filter it by Vlocity Tracking Group.
products:
  - Omnistudio
release: "264"
---
# Create a Report Using Vlocity Tracking Entry Data (Managed Package)

For the managed package runtime, you can create a report of Vlocity Tracking Entry record data and filter it by Vlocity Tracking Group.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click the App Launcher, type report in the Search field, and click **Reports**.
2. Click **New Report**. The Choose Report Type window appears.
3. From the list on the left, select **Other Reports**.
4. From the list on the right, select **Vlocity Tracking Entries**.
5. Click **Continue**. The Report Builder opens with the **Event Name** field already in the report.
6. Click **Filters**, click in the **Add filter** field, and select **Tracking Group** from the list.
7. In the blank field in the pop-up window, type AnalyticsTest, which is the name of the Vlocity Tracking Group.
    
    ![On the Filters tab is a Tracking Group item with a Filter by Tracking Group pop-up. In the pop-up, Operator is equals and the value is AnalyticsTest.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/reportfilter.png)
8. Click **Apply**. The report canvas turns gray.
9. Click **Outline**.
10. Click in the **Add column** field and select **Elapsed Time**.
11. Click in the **Add column** field again and select **Timestamp**.
12. Click **Save & Run**.
13. In the **Report Name** field, type Analytics Test Page Report, then click **Save**. The report runs.
    
    When you scroll to the end, the report looks something like this:
    
    ![The Analytics Test Page Report is a table with columns for Vlocity Tracking Entry Event Name, Elapsed Time, and Timestamp. Event Name values are Card Load, OS Step Load, UI Action, and so on, and Elapsed Time values are in milliseconds.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/report.png)

What’s next:

- You can view Omniscript step timing data in the IDX Workbench Desktop Application. See [Use the IDX Workbench Process Profiler (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_the_idx_workbench_process_profiler.htm&release=264.0.0&type=5 "For the managed package runtime, the Process Profiler lets you view the Tracking Service data for an object in a source or target org.").
- To learn about how Vlocity OmniAnalytics can work with the Google Tag Manager, see the [Workflow to Configure OmniAnalytics with Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_to_configure_omnianalytics_with_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity OmniAnalytics can track user interactions with Omniscripts and Flexcards in combination with Google Analytics and Google Tag Manager.").