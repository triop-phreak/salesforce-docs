---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86020d350b05ae98b42eae349c6da3d77609d0103bfa9975eafcf9bd8b896757
title: Match Prompt ID to Prompt Name to Interpret Report Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_genai_prompts_match_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_genai_prompts_match_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 498d6b4035558e59ef2e957b88eb43e44428db9916eef2e3d8f9fd22e70e682c
description: After you build a report for tracking Generative AI (GenAI) consumption by prompt, the reports lists the prompts using the prompt ID or API name. The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to map the prompt ID with the prompt name.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Match Prompt ID to Prompt Name to Interpret Report Data

After you build a report for tracking Generative AI (GenAI) consumption by prompt, the reports lists the prompts using the prompt ID or API name. The API name usually mirrors the actual prompt name; however, the internal prompt ID isn’t descriptive enough to identify which prompt. But we’ll show you how to map the prompt ID with the prompt name.

The Prompt ID is the unique 18-character ID found in the billing data. To quickly look up the corresponding prompt name and details in Prompt Builder, you’ll substitute the prompt ID in any prompt template with a prompt ID from your usage report.

1. From Setup, find and select **Prompt Builder**.
2. Open any existing prompt template detail page where the Template Type is Flex.
    
    Notice the prompt ID in the page URL.
    
    ![The prompt ID is highlighted in the prompt template URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-prompt-template-flex.png)
3. In the report, copy the prompt ID you want to map.
4. Paste this prompt ID in the prompt template URL.
    
    Now you can see the prompt template detail page that corresponds with the prompt ID in your usage report.
5. Repeat to map additional prompt IDs.