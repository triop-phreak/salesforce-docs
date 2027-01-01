---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403eb80402c8546ddd66d7e173b724ed025ccb260dafd8a7ef1d15654fec7d84
title: Add a Report Type to a Joined Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_adding_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_adding_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 109c4130ad8953bd28dbe0d86542ad264786d0f5427e5729b05ec9b7ac7c24e1
description: Adding a report type lets you expand the set of data available for analysis in a joined report.
products:
  - Cross Cloud
release: "264"
---
# Add a Report Type to a Joined Report

Adding a report type lets you expand the set of data available for analysis in a joined report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d33271e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33271e78 ">To create, edit, and delete joined reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33271e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

Add a Report Type in Lightning Experience

1. To add another report type to the joined report, click **![the add block icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_add_block.png) Add block**.
2. Choose a report type.
3. If you'd like to include standard columns for this report type, leave **Include default columns** checked. If you'd like to add an empty block, uncheck **Include default columns**. In either case, you can customize the block after adding it by adding or removing columns.
4. Click **Add Block**.

Add a Report Type in Salesforce Classic

1. To add another report type, click **Add Report Type**.
2. Choose a report type.
3. Click **OK**.

The additional report type is added. Notice that:

- A new block appears in the report.
- In Lightning Experience, common fields are marked with ![the common fields icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_common_field.png) in the Fields pane. In Salesforce Classic, The Fields pane updates with a new area that contains fields unique to the report type. Fields common to all report types are in the Common Fields area.

To learn more about working with blocks, see [Work with Blocks](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_blocks.htm&release=264.0.0&type=5 "Blocks let you create different views of the information contained in a joined report.").

#### See Also

- [Add a Summary Formula to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_custom_summary_formulas.htm&release=264.0.0&type=5 "Summary formulas in joined reports are just like summary formulas in standard reports, except they can apply to multiple blocks or just one. When you add a summary formula to a block, you specify whether it applies across blocks or only to that block.")
- [How Joined Reports Work](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_format_concepts.htm&release=264.0.0&type=5 "A joined report can contain data from multiple standard or custom report types. You can add report types to a joined report if they have relationships with the same object or objects. For example, if you have a joined report that contains the Opportunities report type, you can add the Cases report type as well because both have a relationship with the Accounts object.")
- [Combine Different Types of Information in a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_joined.htm&release=264.0.0&type=5 "The joined report format lets you view different types of information in a single report. A joined report can contain data from multiple standard or custom report types. You can turn any existing report into a joined report using the report builder.")