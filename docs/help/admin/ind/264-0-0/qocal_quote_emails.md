---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ba26c9ac76971134f152ec7f97f45e479651ba3d7ef9cf3722b352c3e15e1fb
title: Set Up Quote Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_quote_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_quote_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b283352711d3e750bf8d3f20e1264d025daaf52749ad2fb55e6cb00ac489a3
description: Use Einstein to help your sales reps draft emails to share quote proposals with their customers.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Quote Emails

Use Einstein to help your sales reps draft emails to share quote proposals with their customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> with Transaction Management and Einstein for Sales add-on</td></tr></tbody></table>

1. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) to access generative AI features such as Prompt Builder.
2. To create prompt templates for drafting personalized emails for your quote, [enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US), and assign Prompt Template Manager and Prompt Template User permission sets to relevant users.
    
    See [Create a Sales Email Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_sales_email_template.htm&type=5&language=en_US).
3. [Set Up Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_setup.htm&type=5&language=en_US) and assign the Einstein Sales Emails permission set to your sales reps.

When your users click ![Email icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_252_quote_email.png) on quote pages, they will see the **Draft with Einstein** button. They can use this button to generate personalized email content. If necessary, they can revise the content before sending the emails.