---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98b7d4c93061da0f037e041c437934b8577ced77dee7d593158e7dc483a2adb2
title: Export Data from a Digital Wallet Data 360 Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_ootb_reports_export_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_export_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8afb88c1308c3b4b22af91545ed047ae2322ddf6db52ad3c9505bf1423d2e40
description: To analyze Digital Wallet consumption data in an external business intelligence (BI) tool, you can export the data from one of our Data 360 pre-defined reports or a custom Data 360 report built on the TenantEnrichedUsageEvent data lake object (DLO).
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Export Data from a Digital Wallet Data 360 Report

To analyze Digital Wallet consumption data in an external business intelligence (BI) tool, you can export the data from one of our Data 360 pre-defined reports or a custom Data 360 report built on the TenantEnrichedUsageEvent data lake object (DLO).

Be sure that you have the appropriate permissions to:

- Access Digital Wallet.
- Access Data 360 data objects and the data space that contains the TenantEnrichedUsageEvent DLO.
- Create and customize reports.
- Export report data.

If you require assistance, contact your Salesforce admin. For more information, see Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").

Exporting your Digital Wallet data is the best way to get clear visibility into your credit consumption. Pulling this info into your own spreadsheets or BI tools makes it much easier to spot spending trends and budget accurately so you don't run out of credits unexpectedly. Plus, having this data on hand is useful when you want to double-check costs or justify a budget increase.

For security and governance reasons, Data 360 restricts data downloads. However, you can export data from a Data 360 report. You can:

- Build your own Data 360 report based on the standard consumption tags provided by the [TenantEnrichedUsageEvent DLO](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.").
- Start with one of our [pre-defined reports](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer."). If you use a pre-defined report, you can save it as a new report, and then make any necessary changes to include the Digital Wallet consumption data you require. You must save the report as a new report because you can’t directly modify any of the pre-defined reports.

After the report contains the required consumption data, you can export it to a supported download format.

If you plan to build your own report, see Salesforce Help: [Build Custom Reports for Consumption Insights](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_reports_build.htm&release=264.0.0&type=5 "Beyond the predefined reports, the underlying tagged data in Data 360 provides more tailored insights through the TenantEnrichedUsageEvent data lake object (DLO). You can create your own custom reports and dashboards based on your unique business needs."). These steps illustrate how to export consumption data based on a pre-defined Digital Wallet report.

1. From the App Launcher, select **Digital Wallet**.
2. From the Digital Wallet (Consumption Cards) home page, click **View Consumption Insights by Tags**.
    
    If you have any issues accessing the dashboard, see Salesforce Help: [Access and View the Consumption Insights Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_view.htm&release=264.0.0&type=5 "The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.").
3. Select a report, then click **View Report** (1).
    
    In this example, we’re going to export consumption data by agent.
    
    ![Consumption Insights dashboard with the View Report hotlink highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-agent-view-report.png)
4. From the Edit dropdown, select **Save As**.
5. Select a name and the folder for the report, then click **Save**.
6. (Optional) Click **Edit** to make any necessary changes.
7. From the Edit dropdown, select **Export**.
8. Select **Details Only**, and the format for the report data.
    
    ![The Export window that indicates to select Details Only and shows CSV as the desired export format.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-report-export.png)
9. Click **Export**.

You’re now ready to import the data to a spreadsheet or other BI tool.