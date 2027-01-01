---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc5a56fd1cddb598e3cdc9818ed5ba81c0b4448d2311fdd02e1b71b47174d9b6
title: Digital Wallet Report by Feature Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_report_usage_by_feature_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302f1969977872d4d411cb7e5f8b69b506d00a4c939e2810a5e8fb4f5881c224
description: After you create your own version of a Consumption by Feature report, you can decide which features you want to track consumption for in this report. Here are some example feature reports for some popular Salesforce features.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Digital Wallet Report by Feature Examples

After you create your own version of a Consumption by Feature report, you can decide which features you want to track consumption for in this report. Here are some example feature reports for some popular Salesforce features.

These examples assume you’ve created a report based on the existing Consumption by Feature report.

## Report on Usage for Agentforce Coworker

Powered by Data 360, Agentforce Coworker is your AI-powered agent, connecting all your work tools into one conversational interface. Instead of juggling several different apps and pages, you can use Agentforce Coworker to find information, complete tasks, and work with your team and your customers, all in one place.

First, create your own report from the Consumption by Feature report. After you save the out-of-the-box Consumption by Feature report to a new name, you can narrow the scope of the report to just show consumption for Agentforce Coworker.

Click **Edit**, then add a new filter, where Feature Developer Name equals `AgentforceCoworker`. Modify any of the other filter options as required.

![Consumption by Agentforce Coworker Feature report showing a bar chart and units consumed by usage type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-report-coworker.png)

Save and run the report.

## Report on Usage for Agentforce Vibes

Agentforce Vibes shifts Salesforce development beyond traditional chat assistants into an autonomous, agent-driven engineering workflow. It coordinates multiple specialized sub-agents, manages end-to-end project planning, optimizes context boundaries, and automatically suggests code completions as you type.

Agentforce Vibes usage is tracked under Flex Credits as either Standard or Advanced prompts on the consumption card insights page. You can create a report for Agentforce Vibes consumption based on the existing [Consumption by Feature report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_create.htm&release=264.0.0&type=5 "Leverage the existing Consumption by Feature report in the Consumption Insights dashboard to quickly build a custom report to track and monitor specific features of interest. This method is the quickest and easiest way to build a consumption report by feature.").

After you save the out-of-the-box Consumption by Feature report to a new name, you can narrow the scope of the report to just show consumption for Agentforce Vibes.

Click **Edit**, then add a new filter, where Feature Developer Name equals `AgentforceVibesExtension`. Modify any of the other filter options as required.

![Consumption by Agentforce Vibes report with a bar chart showing units consumed grouped by User ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-report-vibes.png)

Save and run the report. When you run the report, you see usage broken down by user ID.

#### See Also

- [_Developer Guide_: About Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-about-home.html)
- [_Developer Guide:_: Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-overview.html)