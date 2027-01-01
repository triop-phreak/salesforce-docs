---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a65121f06e32f2c873c53dfb392c367769acab037450368e93c2bc35c87f93
title: Add A Distributed Marketing Rich Text Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_rich_text_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_rich_text_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 497fbdea257cdc6deee13a1eef0d88ba7b158facc783db5d203b313715eb60cb
description: Follow these steps to add the Distributed Marketing rich text block to Content Builder.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add A Distributed Marketing Rich Text Block

Follow these steps to add the Distributed Marketing rich text block to Content Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22580e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22580e38 ">To add the Distributed Marketing Rich Text Block:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22580e38 ">Installed Package | Administer permission.</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Engagement, navigate to Setup.
2. Select **Apps** under Platform Tools.
3. Select **Installed Package**.
4. Select the Distributed Marketing Package, such as Distributed Marketing.
5. Select **Add Component**.
6. Select **Custom Content Block**.
7. Select **Next**.
8. Name the block. For example: Distributed Rich Text.
9. Add a description. For example: Allow DM business users to enter formatted text.
10. Click the appropriate link. A window opens showing the URL you must copy and paste into your browser.
    1. If your organization uses Hyperforce, use this link: https://distributed-marketing-content-blocks.s1.marketingcloudapps.com/rich-text-block/v1/
    2. If your organization doesn't use Hyperforce, use this link: https://distributed-marketing-content-blocks.{{stackKey}}.marketingcloudapps.com/rich-text-block/v1/

#### See Also

- [Distributed Image Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_image_block.htm&release=264.0.0&type=5 "To help your Marketing Cloud Engagement business users personalize a message, they can choose their own image using the distributed image block and select the image to use in a message. Options include traditional images, offers, head shots, and more.")
- [Distributed Plain Text Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_text_block.htm&release=264.0.0&type=5 "Give Marketing Cloud Engagement business users more flexibility when personalizing messages with the ability to enter plain text in a message. Use this text block to let users contextualize images and marketing content, create their own messages and personal notes, and more.")