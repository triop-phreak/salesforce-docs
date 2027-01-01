---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c548ad375487973ef9241e09b44716ebeee5915fbf967cadfb90a0edb2607fd6
title: Build Custom Reports for Consumption Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_reports_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_reports_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ba8718799d1b28c25170b5e3f76225e1dce4806bd4d65909e73cd9b103921f6
description: Beyond the predefined reports, the underlying tagged data in Data 360 provides more tailored insights through the TenantEnrichedUsageEvent data lake object (DLO). You can create your own custom reports and dashboards based on your unique business needs.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Build Custom Reports for Consumption Insights

Beyond the predefined reports, the underlying tagged data in Data 360 provides more tailored insights through the TenantEnrichedUsageEvent data lake object (DLO). You can create your own custom reports and dashboards based on your unique business needs.

## Use Case 1: Build a Report Based on a Provided Data 360 Report

Required permissions:

- Data Cloud Architect permission set
- Create and Customize Reports or Report Builder (Lightning Experience)

The easiest way to build a custom report using our consumption tagging framework is to base it on one of the provided Digital Wallet reports. After you modify it, you save it as your own custom report. To ensure that you know which reports you and your team created, save them using a unique name in a separate folder.

We don't recommend directly modifying the out-of-the-box reports. This way, when we update any of the provided reports, you receive the updated reports, and your changes remain independent from ours. If you directly modify a report, we skip updating that report in future releases. See [Consumption Insights Dashboard (Data 360 Reports)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.") to get started.

## Use Case 2: Build a Custom Report on Usage by Feature

You can quickly create a reports for just the features you want to monitor by basing your report on the out-of-the-box Consumption by Feature report found in the Consumption Insights dashboard. Or you can build a report from scratch.

See [Create a Report from the Consumption by Feature Report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_create.htm&release=264.0.0&type=5 "Leverage the existing Consumption by Feature report in the Consumption Insights dashboard to quickly build a custom report to track and monitor specific features of interest. This method is the quickest and easiest way to build a consumption report by feature.") for examples and instructions.

## Use Case 3: Build Your Own Viz Based on a Provided Tableau Next Visualization

Required permissions:

- Tableau Next Creator license
- Tableau Next Admin or Tableau Next Platform Analyst permission set
- Data Cloud Architect permission set

You can’t modify the provided Consumption Analytics dashboard visualizations. Therefore, if you want to build a custom report based on a viz, clone the visualization.

From the App Launcher, find and select **Tableau Next**. Go to the Digital Wallet Consumption Analytics workspace. From the Assets list, click to open the visualization you want to clone. From the More Actions dropdown menu, select **Clone**. Make your modifications and save the visualization.

## Use Case 4: Build a Report from Scratch from the TenantEnrichedUsageEvent DLO

The TenantEnrichedUsageEvent DLO is designed to provide direct access to consumption tags from which you can build custom dashboards and reports that offer deeper insights into consumption patterns. When you build custom reports and dashboards directly from the TenantEnrichedUsageEvent DLO, including any underlying queries, you don't incur any costs. That is, you don’t consume Data 360 service credits. It's important to understand that only the TenantEnrichedUsageEvent DLO can be used to build Data 360 or Tableau Next reports/ visualizations, and dashboards. For now, other DLOs aren't supported.

See [TenantEnrichedUsageEvent Data Lake Object Fields Reference](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.") for a description of all fields in this DLO. Fields are organized into categories (recommended, optional, and internal use only) so you can determine which fields to use to provide meaningful data.

## Use Case 5: Build a Custom Report for a Specific Data Space

The Additional Info field in the Consumption Insights Extended Semantic Model contains data about in which data space a billable event occurred. To create a report that filters billable events by data space, create a calculated field for Additional Info. Then build a Data 360 report or Tableau Next visualization that uses the newly created calculated field. After you build the report, you can see usage for future billable events by data space.

See Salesforce Help: [Create a Report or Visualization on Usage by Data Space](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dataspace.htm&release=264.0.0&type=5 "If you use multiple data spaces, you can build a Data 360 report or Tableau Next visualization that breaks down consumption by data space. Data is often partitioned by region, business unit, geography, or security requirements. Select a method based on the reporting tool that you want to use and the underlying data objects available to you.") for to select which method to use to build the report.

## Recommended Report Filters

Here are some recommendations for general report filters. See [Access and View the Consumption Insights Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_view.htm&release=264.0.0&type=5 "The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.") for examples of how to use Resource Type or Root Resource Type to filter on specific features, agents, or sources that you want to see in your report.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d9360e169">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d9360e172">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e169 ">Dataspace</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e172 ">
              <p>The data space associated with the proper DLO, usually, the
                TenantEnrichedUsageEvent DLO. The purpose of this filter is to ensure that you have
                associated the DLO with a data space but isn't used for reporting consumption data
                for the data space. </p>
              <p>If you have multiple data spaces, the first one is listed
                based on alphabetical order. Click to select a different data space from the
                drop-down list.</p>
              <p style="margin-bottom:0;">To create a report that filters consumption by data space,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.">Create a Report on Usage by Data Space Using Our DMO</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.">Create a Tableau Next Viz on Usage by Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e169 ">Entitlement Org ID</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e172 ">The 18-digit ID of the org that holds the entitlements from which the reported
              usage is drawn.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e169 ">FeatureDeveloperName not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e172 ">If creating a report based on features, it excludes rows without data.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e169 ">ResourceIdOrApiName not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e172 ">If creating a report for agents or agent actions, it excludes rows without
              data.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e169 ">RootResourceIdOrApiName not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d9360e172 ">If creating a report for agents or agent actions, it excludes rows without
              data.</td>

          </tr>
        </tbody>
      </table>

- **[Create a Report on Usage by User ID](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_userid.htm&release=264.0.0&type=5)**  
    Build a Data 360 report that uses the User ID field to see which individual users are driving Agentforce credit consumption in your org. Because you build this report directly on the TenantEnrichedUsageEvent data lake object (DLO), you don't incur costs.
- **[Report On Usage by Feature With Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature.htm&release=264.0.0&type=5)**  
    To gain deeper insights into your consumption for specific features, you can build a custom report to monitor and analyze usage patterns. For a streamlined setup, you can base your new report on the out-of-the-box Consumption by Feature report found in the Consumption Insights dashboard. Optionally, to boost the readability of your report, you can swap the cryptic developer (API) feature name for the customer-facing feature name by creating a batch data transform.
- **[View Consumption Insights for a Data Cloud One Companion Org](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_dc1.htm&release=264.0.0&type=5)**  
    By default, the predefined (out-of-the-box) Consumption Insights reports provide you with granular insights for consumption billed to your home org. To view reporting for consumption billed to a companion org, you simply save a copy of a relevant report and add a filter to narrow consumption details to just the companion org.
- **[Query Digital Wallet Data in Tableau](https://help.salesforce.com/s/articleView?id=xcloud.wallet_query_tableau_data.htm&release=264.0.0&type=5)**  
    To analyze and visualize Digital Wallet data in Tableau, you can link to Data Cloud with Tableau’s Data Cloud Connector and query directly from Digital Wallet’s Data Lake Objects (DLOs). Learn how on this page.

#### See Also

- [Consumption Analytics Dashboard (Tableau Next)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_dash.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard, powered by Tableau Next, provides deeper and actionable usage insights. It enables you to drill down to granular analysis for standard consumption tags, for example, flex credits usage per agent or action, and Data 360 consumption by resource.")
- [Access and View the Consumption Insights Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_view.htm&release=264.0.0&type=5 "The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.")