---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d701c17af7d4d363b7d7087af9c542e32c329036b2077252b1b8a271b73d3c29
title: Create and Manage a Reusable Content Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_reusable_content_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_reusable_content_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0cc0387a9688ed235af334338975f0cb82ac356f9938c69286373cf6ad07602
description: Content admins and content managers can combine text, images, links, and buttons into reusable content blocks. The blocks are stored in a marketing workspace, where they’re easily available to content authors, who can add them to any email or landing page. Create different content blocks for different audiences, and use variation rules to personalize which block is delivered to which audience.
products:
  - Marketing
release: "264"
---
# Create and Manage a Reusable Content Block

Content admins and content managers can combine text, images, links, and buttons into reusable content blocks. The blocks are stored in a marketing workspace, where they’re easily available to content authors, who can add them to any email or landing page. Create different content blocks for different audiences, and use variation rules to personalize which block is delivered to which audience.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92609e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92609e49 ">To create, edit, publish, or unpublish a content block:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92609e49 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role of
                content admin or content manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92609e49 ">To use a content block in an email or landing page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92609e49 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor role
              </p>
            </td>

          </tr>
        </tbody>
      </table>

When you use content blocks, keep these considerations in mind.

- A content author can add any content block to an email or landing page, even if the content block is in Draft status. If a content admin or manager publishes the parent content, the draft content block is also published.
- A content block's latest saved version appears on the canvas and in preview, regardless of whether it's published. The latest saved version also appears on the content block’s detail page in Salesforce CMS.
- A content block inherits the brand values of the email or landing page where it’s included. However, a block creator can customize individual style values in a content block. Those choices persist wherever the block is used, regardless of the content’s assigned brand.
- You can’t use dynamic content when creating or editing a reusable content block. To personalize which audience gets a particular content block, create different versions of the content block. Then, in an email, create a variation of the Content Block component and use targeting rules to personalize who gets which content block.
- You can't create variations of the Content Block component on a landing page.

## Create a Content Block

1. From your marketing workspace, create a content block.
    - For an email, click **Add** | **Content Block: Email**.
    - For a landing page, click **Add** | **Content Block: Landing Page**.
2. Add the components for the content block to the canvas and configure them.
    
    ![A content block under construction on the canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_block_create.png)
3. Save and publish the content block.

## Use a Content Block in an Email or Landing Page

1. In an email or on a landing page, add the Content Block component to the canvas and click **Select Block**.
2. Select a content block and click **Add**.
    
    ![A content block in an email on the canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_block_use.png)
3. Optional: In an email only, you can [create a variation](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_create_variations.htm&release=264.0.0&type=5 "Personalize emails or landing pages with dynamic content. Create a single variation and configure a targeting rule to determine when that variation appears. Or create variations that use existing personalization settings and targeting rules by cloning a personalization point. Prioritize the most relevant content if someone qualifies for more than one variation.") of the Content Block component for a different audience.
    1. In the property panel for the Content Block, click **New Variation**.
    2. Name the variation and set its rules.
    3. Replace the default content block with the version of the block that you want to use.
4. Save your work.
5. Preview and test your content.
    - [Preview and test an email.](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_create.htm&release=264.0.0&type=5 "To make sure that your customers get the best experience from your content, preview and test your email. Before you can preview and test, publish at least one segment. You can preview and test an email in any status. Test sends count toward message credits.")
    - [Preview and test a landing page.](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_create.htm&release=264.0.0&type=5 "To see your landing page the same way it appears to the public, preview it from the content detail page or the editor. You can preview landing pages on the Marketing Landing Pages site if you're a site contributor to that site. When you preview your landing page, also review any attached forms. When you preview your landing page, also review any attached forms.")
6. Publish the content.

## Convert a Content Block to a Section

To customize a content block in an email or landing page, convert it to a section. Then, edit the contents of the section. The original content block is unchanged.

1. In the canvas of an email or landing page, select a content block.
2. Click ![Convert to section icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_builder_toolbar_convert_rcb_icon.png) in the toolbar.
    
    If the content block contains multiple sections, the block is converted to multiple sections in your email or landing page.
3. Save your changes.

#### See Also

- [How Dynamic Content and Salesforce Personalization Work Together](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ep.htm&release=264.0.0&type=5 "Dynamic content in Marketing Cloud Next improves conversations and relationships with customers, and it can lead to more effective campaigns. Personalization points, decisions, and targeting rules from Salesforce Personalization power dynamic content. Dynamic components and fields are associated with personalization points, and variations are associated with decisions and targeting rules.")
- [Manage Data Sources for Personalizing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.")