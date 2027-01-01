---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 522ccb899a4743ad2be8a6f7e757bf2c1b672336bdfb0c2f82518a8769eec757
title: Add a Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_adding_blocks.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_adding_blocks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea15222b4c02c1754cad2cbb1918ebfe30aefc37d33c9cf11936f73a93828b4b
description: Adding blocks to joined reports lets you create multiple views of the data included in a single report.
products:
  - Cross Cloud
release: "264"
---
# Add a Block

Adding blocks to joined reports lets you create multiple views of the data included in a single report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d68315e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68315e78 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68315e78 ">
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

Add a block to a joined report in Lightning Experience

1. Create or edit a joined report.
2. Click **![the add block icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_add_block.png) Add Block**.
3. Choose a report type.
4. If you'd like to include standard columns for this report type, leave **Include default columns** checked. If you'd like to add an empty block, uncheck **Include default columns**. In either case, you can customize the block after adding it by adding or removing columns.
5. Click **Add Block**.
6. Click **Save**.

Add a block to a joined report in Salesforce Classic

1. Click and hold a field from the Fields pane, then drag it to the empty area of the Preview pane.
2. When you’ve added the block, notice that standard and field filters for the additional block are added to the Filters pane (1). Also, the new block appears in the Preview pane (2).
    
    ![Dropping the field to create the block in Salesforce Classic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/new_block_step_2.png)
3. Click **Save**.

To delete a block, click ![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/file_actions_arrow.png) in the block header, then click **Remove Block**.

#### See Also

- [Add a Report Type to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_adding_report_types.htm&type=5&language=en_US)
- [Delete a Block](https://help.salesforce.com/s/articleView?id=analytics.reports_deleting_blocks.htm&release=264.0.0&type=5 "When you no longer need a block, delete it.")
- [Add a Summary Formula to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_custom_summary_formulas.htm&release=264.0.0&type=5 "Summary formulas in joined reports are just like summary formulas in standard reports, except they can apply to multiple blocks or just one. When you add a summary formula to a block, you specify whether it applies across blocks or only to that block.")
- [Work with Blocks](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_blocks.htm&release=264.0.0&type=5 "Blocks let you create different views of the information contained in a joined report.")
- [Combine Different Types of Information in a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_joined.htm&release=264.0.0&type=5 "The joined report format lets you view different types of information in a single report. A joined report can contain data from multiple standard or custom report types. You can turn any existing report into a joined report using the report builder.")