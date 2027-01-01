---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 043f69f1cd79cce41ab430ab84e975063700da87f7d735a92b5eb83effb6c570
title: Get Actionable Insights with Standard Consumption Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_usage_tags_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_usage_tags_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33cb1c711945e220669bc1d7fec8203a54bc6bf4245593edea3fd8db4593ba0c
description: Consumption tags are a framework that provides enhanced transparency into your consumption-based products. Digital Wallet provides a set of standard consumption tags, which are additional metadata alongside the standard billing metrics. These tags provide more granular data that enables you to uncover deeper insights into usage patterns. Reports built with standard consumption tags provide visual representations of what agents, usage types, features, and sources (to name a few) are driving consumption and help you determine where you want to further invest.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Get Actionable Insights with Standard Consumption Tags

Consumption tags are a framework that provides enhanced transparency into your consumption-based products. Digital Wallet provides a set of standard consumption tags, which are additional metadata alongside the standard billing metrics. These tags provide more granular data that enables you to uncover deeper insights into usage patterns. Reports built with standard consumption tags provide visual representations of what agents, usage types, features, and sources (to name a few) are driving consumption and help you determine where you want to further invest.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The rich, tagged consumption data, captured in the TenantEnrichedUsageEvent Data Lake Object (DLO), forms the foundation for the provided (out-of-the-box) Consumption Insights and Consumption Analytics dashboards. And because these reports are built using this Digital Wallet DLO, you don’t incur any costs when viewing and refreshing the data associated with the provided dashboards, reports, and visualizations.

 
| Out-of-the-Box Dashboard | For More Information |
| --- | --- |
| Consumption Insights (built using Data 360 reports) | [Consumption Insights Dashboard (Data 360 Reports)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.") |
| Consumption Analytics (powered by Tableau Next) | [Consumption Analytics Dashboard (Tableau Next)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_dash.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard, powered by Tableau Next, provides deeper and actionable usage insights. It enables you to drill down to granular analysis for standard consumption tags, for example, flex credits usage per agent or action, and Data 360 consumption by resource.") |

You can also use the TenantEnrichedUsageEvent DLO to query consumption data and create your own custom reports. See [Custom Reports](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_reports_build.htm&release=264.0.0&type=5 "Beyond the predefined reports, the underlying tagged data in Data 360 provides more tailored insights through the TenantEnrichedUsageEvent data lake object (DLO). You can create your own custom reports and dashboards based on your unique business needs.") for more information.

By providing a more granular understanding of consumption, Data 360 reports or Tableau Next visualizations built using consumption tags enable you to:

- Uncover deeper insights into consumption patterns linked with business use cases.
- Identify the specific drivers of consumption, such as which agents, actions, features, or sources that are consuming the most credits.
- Perform cost and ROI analysis based on specific business operations and use cases.
- View historical usage patterns to predict future needs.

- **[Share Consumption Tags for Enhanced Support](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tags_sharing.htm&release=264.0.0&type=5)**  
    Share your consumption tags data to receive enhanced support and maximize your Salesforce investment. By default, your Digital Wallet consumption tags are private. You can opt to share this data to unlock enhanced support, tailored recommendations, and strategic guidance based on your specific usage patterns.
- **[Consumption Insights Dashboard (Data 360 Reports)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5)**  
    As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.
- **[Consumption Analytics Dashboard (Tableau Next)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_dash.htm&release=264.0.0&type=5)**  
    The Consumption Analytics dashboard, powered by Tableau Next, provides deeper and actionable usage insights. It enables you to drill down to granular analysis for standard consumption tags, for example, flex credits usage per agent or action, and Data 360 consumption by resource.
- **[Track Consumption for Generative AI Prompts for Flex Credits](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_usage.htm&release=264.0.0&type=5)**  
    For enterprises running Agentforce, tracking consumption by agent, action and usage type might not be enough. But how do you know which Generative AI (GenAI) prompt for Flex Credits is generating the highest consumption? You build a Data 360 report that breaks down consumption by GenAI prompt.
- **[Export Data from a Digital Wallet Data 360 Report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_export_data.htm&release=264.0.0&type=5)**  
    To analyze Digital Wallet consumption data in an external business intelligence (BI) tool, you can export the data from one of our Data 360 pre-defined reports or a custom Data 360 report built on the TenantEnrichedUsageEvent data lake object (DLO).

#### See Also

- [_Salesforce Help_: Work with Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_consume.htm&language=en_US)
- [_Salesforce Help_: User Permissions for Sharing Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing_permissions.htm&language=en_US)
- [_Salesforce Help_: Data 360 Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US)
- [_Salesforce Help_: Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
- [_Salesforce Help_: Data Cloud Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&language=en_US)
- [_Salesforce Help_: Data 360 Reports and Dashboards: Limits and Limitations](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_limits.htm&language=en_US)
- [_Salesforce Help_: Data 360 Reportable Resource References](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm&language=en_US)