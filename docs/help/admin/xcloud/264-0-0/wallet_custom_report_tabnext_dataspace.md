---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1155b52995e5de6ad0cf3dc48ed013e794df5570d88e05650c420468b891787
title: Create a Tableau Next Viz on Usage by Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_report_tabnext_dataspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0606734fd5b7c0c957285b6eb6270eb9b920b39db59d21159dcbef8813aff10e
description: Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Tableau Next Viz on Usage by Data Space

Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.

Before you begin, [install the Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts."). It contains the Consumption Insights Extended semantic data model (SDM) and Consumption Insights data model object (DMO) on which the reports are built. The SDM powers the Tableau Next visualizations.

To create a report that uses the data space attribute, first create a calculated field in the Digital Wallet Consumption Insights Extended Semantic Model (SDM).

1. From the App Launcher, select **Tableau Next**.
2. Find and click the **Consumption Insights Extended Semantic Model**.
3. Click **Edit**, then under Calculated Fields, click **+** to add a calculated field.
    1. For Field Type, select **Dimension**.
    2. For Data Type, select **Text**.
    3. For Name, enter **Data Space**, or some other descriptive name.
    4. In the Formula field, enter:
        
        ```
        REGEXP_EXTRACT([Consumtpion Insights DMO].[Additional Info], '"data_space":\s+"(.*?)"')
        ```
    5. Click **Save**.

Next: create the Tableau Next visualization.

## Create the Vizualization

After you create the calculated field, you can use it in a Tableau Next visualization. If the Consumption Insights Extended Semantic Model isn’t in a workspace, first add it to one to be able to create the viz. We suggest adding it to the Digital Wallet Consumption Analytics workspace, which contains other Digital Wallet consumption tag objects and Tableau Next assets.

1. From the Tableau Next home page, click **Explore All Assets**.
2. Add the Consumption Insights Extended Semantic Model to the Digital Wallet Consumption Analytics workspace.
    1. Find the Digital Wallet Consumption Analytics asset, then click the **Digital Wallet Consumption Analytics** workspace link (Location).
    2. Click **Add** | **Semantic Model**.
    3. Select **Consumption Insights Extended Semantic Model**, then click **Create**.
        
        Now that the Extended SDM is in a workspace, you can create the visualization.
3. Click the workspace tab to go back to it, then click **Add** | **Visualization**.
4. Drag **Data Space**, or the name you specified for the calculated field, to Rows, and then drag Units Consumed to Columns.
    
    You now see a breakdown of the consumption per data space. You can add this viz to a dashboard or create more visualizations.
    
    ![Tableau Next visualization that breaks down consumption by data space.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-tabnext-dataspace-attrib.png)
5. Save the viz.

#### See Also

- [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.")