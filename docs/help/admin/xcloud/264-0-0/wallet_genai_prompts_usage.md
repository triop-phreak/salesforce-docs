---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a856bd5d39e1387326684adc25ffe02998b8d8fe0eaa8377a8278c6269e6442
title: Track Consumption for Generative AI Prompts for Flex Credits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_genai_prompts_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a391087054e97467897f57a0f69396376121537cf3dbfdff217bf2a0712bc267
description: For enterprises running Agentforce, tracking consumption by agent, action and usage type might not be enough. But how do you know which Generative AI (GenAI) prompt for Flex Credits is generating the highest consumption? You build a Data 360 report that breaks down consumption by GenAI prompt.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Track Consumption for Generative AI Prompts for Flex Credits

For enterprises running Agentforce, tracking consumption by agent, action and usage type might not be enough. But how do you know which Generative AI (GenAI) prompt for Flex Credits is generating the highest consumption? You build a Data 360 report that breaks down consumption by GenAI prompt.

We’ll show you two ways you can get started to quickly build a report.

- Create a report based on an existing report. Create a new report based on the Consumption by Sources report with some minor modifications. This report uses the TenantEnrichedUsageEvent DLO.
- Create a report from scratch that uses the Consumption Insights DMO.

Using either of these two methods, you don’t incur costs to build or run the report.

- **[Create a Report for Generative AI Prompts Usage Based on an Existing Report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_report_saveas.htm&release=264.0.0&type=5)**  
    To quickly create a report on Generative AI (GenAI) Prompt consumption (Flex Credits only), use the existing Consumption by Sources report as a starting place. You can then save the report to a new name.
- **[Build a Report for Generative AI Prompts Usage](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_report_from_scratch.htm&release=264.0.0&type=5)**  
    Build a Data 360 report for Generative AI (GenAI) prompts for Flex Credits from scratch that uses the Calculated Insights data model object (DMO). Using this DMO to build a report from scratch allows you to create a completely custom report structure.
- **[Match Prompt ID to Prompt Name to Interpret Report Data](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_match_ids.htm&release=264.0.0&type=5)**  
    After you build a report for tracking Generative AI (GenAI) consumption by prompt, the reports lists the prompts using the prompt ID or API name. The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to map the prompt ID with the prompt name.

#### See Also

- [_Salesforce Help_: Data 360 Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&language=en_US)
- [_Salesforce Help_: Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)