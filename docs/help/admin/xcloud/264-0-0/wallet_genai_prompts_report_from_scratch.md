---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e2421ba3f0393c3f3125628ff9639d6c6b06aca61aecc7eb549f0387ae5761a
title: Build a Report for Generative AI Prompts Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_genai_prompts_report_from_scratch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_report_from_scratch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d886e88756c2d4786dbc4f29fdf07e1911939b7df4889feab807cad9ffa90ae1
description: Build a Data 360 report for Generative AI (GenAI) prompts for Flex Credits from scratch that uses the Calculated Insights data model object (DMO). Using this DMO to build a report from scratch allows you to create a completely custom report structure.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Build a Report for Generative AI Prompts Usage

Build a Data 360 report for Generative AI (GenAI) prompts for Flex Credits from scratch that uses the Calculated Insights data model object (DMO). Using this DMO to build a report from scratch allows you to create a completely custom report structure.

Before you begin, [install the Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts."), which contains the Consumption Insights DMO on which you build this report. See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") to make sure you have the permissions to access Digital Wallet objects, install the Consumption Tagging app, and create Data 360 reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note The Custom Tagging app also contains assets for building Tableau Next reports and for other Digital Wallet advanced features. However, if you don’t want to install the Custom Tagging app or don’t have the privileges to do so, you can also build this report using the TenantEnrichedUsageEvent data lake object (DLO).

1. From the App Launcher, select Data 360, then go to Reports.
2. Click **New Report**.
    1. For the Category, select **Data Cloud**, find and select **Consumption Insights DMO**.
    2. Click **Start Report**.
3. For Outline, in Group Rows, find and select **Resource ID Or API Name**.
4. Add these columns:
    
    - Units Consumed
    - Usage Type Developer Name
    - Event Time
    - Card Name
5. For Filters, add **Resource Type equals GenAiPromptTemplate**, then click **Apply**.
6. Save and run the report.
    
    The reports lists the prompts using the prompt ID (1) or API name (2).
    
    ![The GenAI by prompt report in Edit mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-genai-prompt-report-dmo.png)
    
    The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to [map the prompt ID with the prompt name](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_match_ids.htm&release=264.0.0&type=5 "After you build a report for tracking Generative AI (GenAI) consumption by prompt, the reports lists the prompts using the prompt ID or API name. The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to map the prompt ID with the prompt name.").

#### See Also

- [Consumption Insights Dashboard (Data 360 Reports)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.")
- [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.")