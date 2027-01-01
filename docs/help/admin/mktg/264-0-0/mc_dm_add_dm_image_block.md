---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f6159944df1a4f58f9fd2c5fa29214cfd2cb49f395c60a83d49ef03980e44a4
title: Add a Distributed Marketing Image Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_dm_image_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_dm_image_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3847640073dd61a5ad5fb33339eb4ab417489e3adce6da466baa69c1ecd329df
description: Follow these steps to add the Distributed Marketing image block to Content Builder.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add a Distributed Marketing Image Block

Follow these steps to add the Distributed Marketing image block to Content Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29252e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29252e38 ">To add the Distributed Marketing Image Block</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29252e38 ">Installed Package | Administer permission</td>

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
8. Name the block, such as Distributed Image.
9. Add a description, such as Allow DM business users to enter images.
10. Click the appropriate link. A window opens showing the URL you must copy and paste into your browser.
    1. If your organization uses Hyperforce, use this link: https://distributed-marketing-content-blocks.s1.marketingcloudapps.com/image-block/v1/
    2. If your organization doesn't use Hyperforce, use this link: https://distributed-marketing-content-blocks.{{stackKey}}.marketingcloudapps.com/image-block/v1/

#### See Also

- [Distributed Plain Text Block](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_dist_text_block.htm&release=264.0.0&type=5 "Give Marketing Cloud Engagement business users more flexibility when personalizing messages with the ability to enter plain text in a message. Use this text block to let users contextualize images and marketing content, create their own messages and personal notes, and more.")