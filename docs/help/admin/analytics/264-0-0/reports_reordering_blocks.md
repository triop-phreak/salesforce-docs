---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbc0daf37cc6de0868333ce347f878bf653b060dafadf3bde95d266b0199eb39
title: Reorder Blocks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_reordering_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_reordering_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aab7af5f8e5602fe59c1b85f9028c9102a63e3b4735e705c68148596d20fc25
description: You can reorder blocks in joined reports. Reordering blocks affects the report’s appearance but doesn’t affect the data in the blocks.
products:
  - Cross Cloud
release: "264"
---
# Reorder Blocks

You can reorder blocks in joined reports. Reordering blocks affects the report’s appearance but doesn’t affect the data in the blocks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d22000e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22000e78 ">To create, edit, and delete joined reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22000e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

When you reorder blocks, block numbers don't change. For example, if you have a report containing three blocks, and you move block 1 to a new position to the right of block 3, the blocks now display as block 2, block 3, and block 1. To avoid confusion, rename the blocks.

When reordering a block, you move it to either the left or right of an existing block.

1. From the Columns section of the Outline panel, click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/questions_portal_hide_snapshot.png)** adjacent to the name of the block you wish to reorder.
2. To move the block left, click **Move Block Up**. To move the block right, click **Move Block Down**.
3. Click **Save**.

#### See Also

- [Rename a Block](https://help.salesforce.com/s/articleView?id=analytics.reports_renaming_blocks.htm&release=264.0.0&type=5 "You can rename blocks to provide more user-friendly descriptions of the information they contain.")
- [Work with Blocks](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_blocks.htm&release=264.0.0&type=5 "Blocks let you create different views of the information contained in a joined report.")