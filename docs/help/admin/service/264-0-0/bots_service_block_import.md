---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4679ef6f0851a2999b7fcc17d5cbec2b399a8052a36bf73bc1d63648a8211cd6
title: Import an Einstein Bot Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_block_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_block_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc21146f997656513fa6d46e50d9c1c5773b83b5484bde391ed063e80e65245
description: Bot blocks are a group of components that you can import to multiple bots. Blocks are pieces of bots, as opposed to a bot template, which contains functionality for a whole bot.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Import an Einstein Bot Block

Bot blocks are a group of components that you can import to multiple bots. Blocks are pieces of bots, as opposed to a bot template, which contains functionality for a whole bot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6799e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6799e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6799e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the bot you want to use as the destination for this block.
2. On the dialog menu, click the plus icon, and then select **Import a Block**.
    
    ![Click the plus icon to import a block.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_block_import_start.png)
3. Select the block from the list of available blocks. Then click **Next**.
4. Review the block details and rename it to fit your bot. Then click **Next**.
5. Blocks can include references to dialogs. You can resolve these references by mapping them to a bot dialog or by creating a bot dialog. Resolve all open dialogs and click **Next**.
6. Resolve any included goals into your bot by creating a new goal or mapping to an existing goal. Click **Next**.
7. Confirm mappings to the block variables. New variables are created by default, but you can choose to map them to existing variables instead. Click **Next**.
8. Click **Finish**.

Your block is created as a dialog group in your bot. The dialog group counts towards your total allowed dialog groups in your bot version.

After you import a block into your bot, it turns into a dialog group and is no longer connected to the block template. Updates to the block template don’t affect the dialog group created from the block.

Some blocks require additional customization. See [Explore the Einstein Bot Block Library](https://help.salesforce.com/s/articleView?id=service.bots_service_block_library.htm&release=264.0.0&type=5 "Learn about Einstein bot blocks designed for specific clouds and use cases.").

To remove a dialog group created from a block, click the dropdown next to the dialog group name and select **Ungroup**. The dialog group is deleted and all dialogs part of that group are listed in the main dialog listing. To remove a block and all its dialogs, delete the dialogs first and then select **Ungroup**.