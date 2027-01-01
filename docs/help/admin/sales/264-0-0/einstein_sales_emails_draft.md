---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72789f22d1d33a233462fe628b412fcc4efcec4afa2acb2588655c78a384af61
title: Draft a Sales Email with Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sales_emails_draft.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sales_emails_draft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 426ea980c7b12dbe95024ab4b1de5cb6f8c3cb62ab016cc72a3c04a19cc3c20b
description: Use the power of AI to draft your next email. Like email templates, generated emails pull in a contact’s name and information to customize the email. But unlike a static template, generative AI creates a new, personalized output every time.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Draft a Sales Email with Generative AI

Use the power of AI to draft your next email. Like email templates, generated emails pull in a contact’s name and information to customize the email. But unlike a static template, generative AI creates a new, personalized output every time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Einstein for Sales add-on, which is available for an extra cost in <strong>Performance</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89598e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89598e66 ">To create sales emails with generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89598e66 ">Einstein Sales Emails permission set</td>

          </tr>
        </tbody>
      </table>

[Watch a demo](https://salesforce.vidyard.com/watch/iGVPAuCqV89eVsjRBhFeB9).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note

The language used to write the prompt instructions or any response language requested in the instructions doesn’t determine the output language. Instead, the execution logic determines the language used in the response. [Learn how the output language is determined](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_single_template_languages.htm&language=en_US).

This feature is available as a part of Einstein for Sales, and requires that a Salesforce admin turn on the feature and assign the correct permissions. If you don’t see the Draft with AI button in the email composer, ask your Salesforce admin about [setting up Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_setup.htm&type=5&language=en_US).

1. Use AI to create emails in Salesforce and in Salesforce email integrations for Outlook and Gmail.
    - In Salesforce, open the email composer in a record, such as a contact or lead, in Lightning Experience. Drafting with AI is available in the standard email activity composer, not in the Case email composer.
    - In Gmail or Outlook integrations, locate the Draft with AI component in the email application pane.
2. Enter a recipient with a contact or lead record in Salesforce, where the record has an email address.
3. Click **Draft with AI**.
    
    ![The Draft with AI button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_users_email/einstein_gpt_sales_emails_draft_click_draft_with_einstein.png)
4. Decide whether to use pre-made email instructions or create your own.
    - **Use premade email instructions.** Select a pre-made email instruction, such as an introduction or a follow-up nudge. Depending on the email type, include related object information, such as product information. Select or search for a product and click **Continue**.
        
        ![Select a premade email instruction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_users_email/rn_sales_einstein_sales_emails_draft_with_templates.png)
    - **Write your own instructions.** Enter your instructions and click **Draft Email**. A proposed draft email appears for you to review. To use this feature, the **Add Email Prompt Instructions** setting must be turned on in Salesforce setup.
5. Review the draft and adjust it as you like. Fill in any missing details left in the draft.
    
    Be sure to fill in any missing details where Einstein leaves a spot for you to customize the email. For example, when the email suggests a meeting with the customer, you see \[Customize: DATE AND TIME\] where you can add a possible meeting time.
6. Send the email.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.

#### See Also

- [_Salesforce Help_: Understand How Generative AI Creates Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_overview.htm&language=en_US)
- [_Salesforce Help_: Set Up Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_setup.htm&language=en_US)
- [_Salesforce Help_: Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)
- [_Salesforce Help_: Using a Single Prompt Template for Multiple Languages](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_multi_languages.htm&language=en_US)