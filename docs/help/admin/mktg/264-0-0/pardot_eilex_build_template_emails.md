---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28755b1611f9b9472880dde92b3e816e7efb373427ed13e7e1dacd9ca4775308
title: Create Enhanced Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_build_template_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_build_template_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df06fe90512a34226109f4991c7173bdbabc40a3cf10056ee96aa8bfaf3c879d
description: Provide basic email information to create an email content record, and then build from scratch or edit existing email content. To make email creation even easier, Account Engagement offers email templates that help you reuse email designs.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Enhanced Emails

Provide basic email information to create an email content record, and then build from scratch or edit existing email content. To make email creation even easier, Account Engagement offers email templates that help you reuse email designs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82054e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82054e72 ">To build an email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82054e72 ">
              <p>Manage Email Content</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Access Drag-and-Drop Content Builder</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82054e72 ">To add custom components in email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82054e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

The email Subject and HTML Body field content is automatically copied from the template that you select.

1. From the Email Content tab, click **New**.
2. Enter an email name for internal use.
3. To begin from an email template, select a template.
    
    Only email templates created from the email template builder are available for selection.
4. Save your work.
5. To add components and customize your content, click **Edit in Builder**.
    - To try out the new content builder, select **New email experience**. To learn more, see [Create Content in Marketing Cloud Growth](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_create.htm&language=en_US).
    - To continue using the standard Enhanced Email builder, select **Existing email experience**.
6. Drag a component from the list to the canvas where you want it to appear.
    
    An editing pane opens where you can add content and style fields.
7. After you add your content, save your work.

To work with the text-only version of your email, edit the email content record. In the Text Body field, enter new text, or click **Sync from HTML** to use the text that you added in the builder.

#### See Also

- [Preview and Test Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_preview_test.htm&release=264.0.0&type=5 "Before sending your email, preview it as a specific prospect, and then test send it to troubleshoot personalization issues. You can send a test email to a test list or to individual email addresses. Test emails don’t include merge field data.")