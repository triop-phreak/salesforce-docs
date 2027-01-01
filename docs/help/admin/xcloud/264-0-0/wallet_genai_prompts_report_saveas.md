---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc392376cee8f1044e3273eb4a7112b797848d1256a40714ec1ce94ae4f5a3b5
title: Create a Report for Generative AI Prompts Usage Based on an Existing Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_genai_prompts_report_saveas.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_report_saveas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b14573953f8c932bd4e89165274f6e3a11e9eb66cc58f2b1f359bbf1d43986ed
description: To quickly create a report on Generative AI (GenAI) Prompt consumption (Flex Credits only), use the existing Consumption by Sources report as a starting place. You can then save the report to a new name.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Report for Generative AI Prompts Usage Based on an Existing Report

To quickly create a report on Generative AI (GenAI) Prompt consumption (Flex Credits only), use the existing Consumption by Sources report as a starting place. You can then save the report to a new name.

1. From the App Launcher, select **Digital Wallet**.
    
    If necessary, select Consumption Cards.
2. Click **View Consumption Insights by Tags** to access the Consumption Insights by Tags dashboard.
3. Locate the Consumption by Sources report, then click **View Report (Consumption by Sources)** to edit the report.
4. From the Edit dropdown menu, select **Save As**.
    1. Name the report, and optionally update the description or report folder.
    2. Click **Save**.
5. Click **Edit**, then click **Filters**.
6. Under Filters, add **Resource Type equals GenAiPromptTemplate**, then click **Apply**.
7. (Optional) To see prompt usage by feature, go to Outline.
    
    Under Group Rows, add **Feature Developer Name**.
8. Save and run the report.
    
    The reports lists the prompts using the prompt ID (1) or API name (2).
    
    ![The GenAI by prompt report in Edit mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-genai-prompt-report-teue.png)
    
    The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to [map the prompt ID with the prompt name](https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_match_ids.htm&release=264.0.0&type=5 "After you build a report for tracking Generative AI (GenAI) consumption by prompt, the reports lists the prompts using the prompt ID or API name. The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to map the prompt ID with the prompt name.").

#### See Also

- [Consumption Insights Dashboard (Data 360 Reports)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.")