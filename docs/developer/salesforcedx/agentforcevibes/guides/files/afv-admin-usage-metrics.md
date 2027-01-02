---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71fd73da85c673e137580d9a6ab79f4d85a79a62869211ba0c5407d5506b557b
title: Access Usage Metrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-admin-usage-metrics.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-usage-metrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 455933468e40ced46d64efceb45d08b154ccf803755d9328e84c04d5f53be43a
products:
  - Agentforce
---
# Access Usage Metrics

Users with the `DevOps Center Administrator` permission set can enable the Analytics tab of DevOps Center. After it’s enabled, DevOps users can track and analyze detailed Agentforce Vibes usage metrics in the Agentic Development dashboard.

Alternatively, admins with the `System Administrator` can download a more limited set of Agentforce Vibes usage data as a CSV file.

## Generate the Agentic Development Dashboard (Developer Preview)

The dashboard aggregates Agentforce Vibes activity and provides insights about AI-powered development, developer productivity metrics, and AI models utilization.

For more information, see [Salesforce Help: Access Agentforce Vibes Usage with Agentic Development (Developer Preview)](https://help.salesforce.com/s/articleView?id=platform.devops_center_agentic_development.htm).

## Download Agentforce Vibes Usage Data in a CSV File

A subset of metrics available in the Agentic Development dashboard are also available to download as CSV file from your production org. To start the download, go to **Setup** > **Agentforce Vibes Extension** and click **Download Usage Data**. The CSV file aggregates usage across all sandboxes and scratch orgs associated with that production org. It downloads locally and includes only the previous 30 days of usage.

Use the file in spreadsheets, BI tools, or custom scripts for analysis and reporting. Note that the download includes only the previous 30 days. You can't select a custom time range.

**note:** [Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&type=5)  is the only source of truth for tokens consumed under consumption-based pricing and Flex Credit usage. The CSV file provides AI usage data for the org, which may include both metered and unmetered usage, as well as free-tier usage for applicable Agentforce Vibes versions. Don't use the CSV file to track Flex Credit usage or metered token consumption. It provides only an approximation of token usage and may not reflect exact consumption totals.

**warning:** CSV usage data is not accurate for activity recorded between Agentforce Vibes 4.0.0 to 4.24.0. For accurate usage metrics, upgrade to 4.25.0 or later and allow one full month of usage before relying on the CSV data.
