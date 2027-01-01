---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99547527b055b3a9e62f2b66252f838ebc077d45538d221ae30d22ef70cbaf05
title: Set Up Quote Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_quote_einstein_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_quote_einstein_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1432a0c7acb409408d60d146db729c10a833b3562131e204e7ad913004491587
description: Set up Einstein Generative AI and configure quote page layouts to provide sales reps with digestible quote overviews. By using customer data, Einstein summarizes records so reps quickly see the current state of a deal, customer, or prospect for approval.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Quote Summaries

Set up Einstein Generative AI and configure quote page layouts to provide sales reps with digestible quote overviews. By using customer data, Einstein summarizes records so reps quickly see the current state of a deal, customer, or prospect for approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> with Transaction Management and Einstein for Sales add-on</td></tr></tbody></table>

1. [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) to access generative AI features.
2. Enable Prompt Builder to create prompt templates for drafting personalized summaries.
    
    Assign the required permission sets to your users.
3. Assign the required permission sets to your users.
    - Prompt Template Manager
    - Prompt Template User
    - Einstein Sales Summaries User
4. [Enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US).
5. Add the Einstein Summary component to the quote page layout. To learn how to configure record pages, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
    1. Click the Einstein Summary component to edit its properties.
    2. Select the Record Summary prompt template type. Select the Summarize Quote prompt template. Save your changes.
    3. Select the Summarize Quote prompt template. Save your changes.
    4. Select the Summarize Quote prompt template. Save your changes.

After you save your changes, verify the quote summary availability.

- The Quote Summary component appears on quote pages.
- Your users can generate overviews of quotes that use the prompt templates.