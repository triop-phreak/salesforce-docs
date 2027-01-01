---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b354210e1f4c63b98035f8cc11ab272f23292835ba9b319ccd7f01658d9520d
title: Work with Content Variants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_create_variants.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create_variants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9bb46d02921f44ba72e74739f53ac95257c3bda79d2093a991656cefbbb791b
description: Create alternate versions of generated content to test different creative directions, audiences, or locales while keeping the same campaign context and grounding. Make targeted edits, update images, change personalization options, generate a localized variant, or create other options with differing subject lines. For example, if your marketing brief or prompt defines more than one audience, you can request to generate a variant with a unique style, tone, and data strategy for each audience.
products:
  - Marketing
release: "264"
---
# Work with Content Variants

Create alternate versions of generated content to test different creative directions, audiences, or locales while keeping the same campaign context and grounding. Make targeted edits, update images, change personalization options, generate a localized variant, or create other options with differing subject lines. For example, if your marketing brief or prompt defines more than one audience, you can request to generate a variant with a unique style, tone, and data strategy for each audience.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28601e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28601e47 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28601e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28601e47 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28601e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the workspace that contains the messages you want to vary.
2. Select a message and create a variant.
    - Ask the agent to create variants. For example, enter a prompt such as `Generate two new email messages for Audience 1 and Audience 2. The tone for Audience 1 should be conversational and the tone for Audience 2 should be professional.`
    - Make edits, image updates, or personalization changes to create an alternate version of the message.
3. Review and refine each variant as needed before you publish.
    
    See [Refine Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_refine.htm&release=264.0.0&type=5 "In the prompt window, ask to refine generated content for email and messaging channels, including headlines, subject lines, tone, images, and other elements.") and [Edit Content Manually](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_edit_manual.htm&release=264.0.0&type=5 "Edit generated content for email and messaging channels directly for precise messaging and design control, including HTML, CSS, and image updates. Select an element in the canvas, such as text, an image, or a button, to reveal editing tools available for that element.").

You can publish one or more approved variants to Salesforce CMS so they're available to use in campaigns for testing or specific audience targeting. See [Preview and Publish Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_preview_publish.htm&release=264.0.0&type=5 "Preview content across devices and locales, preview personalization as a specific recipient, and send test emails before you publish. Publish content from your content workspace to Salesforce CMS so that it's available to use in campaigns.").