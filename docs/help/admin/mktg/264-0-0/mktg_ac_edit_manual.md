---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 204e78ded20d71d43a4d546185c473055dfa04f6eaf7f1143c58e1f1b1cb7490
title: Edit Content Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_edit_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_edit_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0d75329ff8a7e65430a3d765f373ed9d2fff48a266652c79ca619f4b70f365e
description: Edit generated content for email and messaging channels directly for precise messaging and design control, including HTML, CSS, and image updates. Select an element in the canvas, such as text, an image, or a button, to reveal editing tools available for that element.
products:
  - Marketing
release: "264"
---
# Edit Content Manually

Edit generated content for email and messaging channels directly for precise messaging and design control, including HTML, CSS, and image updates. Select an element in the canvas, such as text, an image, or a button, to reveal editing tools available for that element.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30469e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30469e47 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30469e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30469e47 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30469e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In your workspace, open the email or message that you want to edit.
2. To edit text for an email, SMS, MMS, or RCS message, click the text and make your changes.
    
    Select the message text to reveal the available editing tools.
3. For email, you can also click the **Code** tab and make your changes directly in the HTML.
    
    For detailed, custom control over your email design, edit the HTML and CSS. The code editor includes syntax highlighting and structure editing, and it supports AMPScript. Advanced users can also use Handlebars templating language to add scripting and conditional logic.
4. Optionally, add a link to your email content.
    
    - Add a button element to your email, and then in the button's properties, change the button type to **Link**.
    - Click the **Code** tab, and manually edit the HTML to insert an `<a>` link.
    
    If you manually add or edit HTML elements, include the required custom data attributes so that your content stays selectable and editable in the editor. See [HTML Requirements for Manually Edited Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_html_editing_ref.htm&release=264.0.0&type=5 "The agentic content code editor supports standard and workspace-specific HTML tags. Review the required data attributes so that manually added or edited HTML elements stay selectable and editable in the visual editor.").
5. Select an image to reveal its editing tools, and then remove it, resize it, or replace it with one of your uploaded images.

After you finish editing, create variants if needed, and then publish approved content. See [Work with Content Variants](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create_variants.htm&release=264.0.0&type=5 "Create alternate versions of generated content to test different creative directions, audiences, or locales while keeping the same campaign context and grounding. Make targeted edits, update images, change personalization options, generate a localized variant, or create other options with differing subject lines. For example, if your marketing brief or prompt defines more than one audience, you can request to generate a variant with a unique style, tone, and data strategy for each audience.") and [Preview and Publish Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_preview_publish.htm&release=264.0.0&type=5 "Preview content across devices and locales, preview personalization as a specific recipient, and send test emails before you publish. Publish content from your content workspace to Salesforce CMS so that it's available to use in campaigns.").

- **[HTML Requirements for Manually Edited Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_html_editing_ref.htm&release=264.0.0&type=5)**  
    The agentic content code editor supports standard and workspace-specific HTML tags. Review the required data attributes so that manually added or edited HTML elements stay selectable and editable in the visual editor.