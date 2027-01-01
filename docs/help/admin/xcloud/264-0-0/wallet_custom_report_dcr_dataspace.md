---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ab67aa65993f4a202b5af5b797c7a18650ba789760b2067f837271b623a81b
title: Create a Report on Usage by Data Space Using Our DMO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_report_dcr_dataspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e20d06f93399141bb74780320ed7e13597ed600f811819ec373aad86ad696786
description: Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Report on Usage by Data Space Using Our DMO

Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.

Before you begin, [install the Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts."). It contains the Consumption Insights Extended semantic data model (SDM) and Consumption Insights data model object (DMO) on which the reports are built.

To create a report that uses the data space attribute, you create a calculated field in the Data 360 semantic layer.

1. From the App Launcher, select **Data Cloud**.
2. From Semantic Layer, click **Consumption Insights Extended Semantic Model**.
3. Under Calculated Fields, click **+** to add a calculated field.
    1. For Field Type, select **Dimension**.
    2. For Data Type, select **Text**.
    3. For Name, enter **Data Space**, or some other descriptive name.
    4. In the Formula field, enter:
        
        ```
        REGEXP_EXTRACT([Consumption Insights DMO].[Additional Info], '"data_space":\s+"(.*?)"')
        ```
    5. Click **Save**.
4. Back in the Semantic Model Builder, click **Test Model** to verify it works as expected.
    1. For Dimension, select **Data Space**, or the name you specified for the calculated field.
    2. For Measurement, select **Units Consumed**.
    3. Click **Run**.

Next: create the Data 360 report.

## Create the Report

After you create the semantic model with a calculated field, you can create a report that breaks down consumption by data space.

1. In Data Cloud, select **Reports**.
2. Click **New Report**, click **Semantic Data Models**, then select **Consumption Insights Extended Semantic Model**.
3. Click **Start Report**.
4. For Group Rows, select **Data Space**, or the name you specified for the calculated field.
5. For Columns, select **Units Consumed**.
6. Click **Run**.
7. Don't forget to Save the report.

This dimension is now available to use in other Data 360 reports.

![Data 360 report that breaks down consumption by data space.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-dcr-dataspace-attrib.png)

#### See Also

- [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.")