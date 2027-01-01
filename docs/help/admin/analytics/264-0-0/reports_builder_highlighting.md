---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a60ddce6e8ab6f5d190fcbc74bb9983eaeaa74428d358b6b34d6cd129ab13e65
title: Highlight Data Ranges with Conditional Formatting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_builder_highlighting.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_builder_highlighting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840a19563efa41b21847a3bcdc179db5878b3718d13386a437479e2303dd3fda
description: Highlight field values reports based on ranges and colors you specify. You can apply conditional formatting to reports that are grouped by rows (summary reports) or grouped by rows and columns (matrix reports).
products:
  - Cross Cloud
release: "264"
---
# Highlight Data Ranges with Conditional Formatting

Highlight field values reports based on ranges and colors you specify. You can apply conditional formatting to reports that are grouped by rows (summary reports) or grouped by rows and columns (matrix reports).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d36829e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e88 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e88 ">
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

In Lightning Experience, you can set up to five rules and define custom colors for each range. To enable conditional highlighting, your report must be a summary report (grouped by rows) or matrix report (grouped by rows and columns). It must also contain at least one summary field or custom summary formula.

Click **Conditional Formatting**. In Add Conditional Formatting Rule, select a summary or custom summary formula field that serves as a KPI for your business. You can also apply conditional formatting to grand totals in a matrix report. Set the breakpoint values and their range colors for each bin. When you’re ready to apply the conditional formatting rule, click **Done**.

In Salesforce Classic, you can set up to three formatting rules. To set conditional highlighting, click **Show** | **Conditional Highlighting** in report builder, then set the breakpoint values and their range colors as follows:

 
| Field | Description |
| --- | --- |
| Summary | Choose a summary field whose number ranges you want represented by colors. |
| Low Color | Select a color to represent data that falls below the Low Breakpoint value. |
| Low Breakpoint | The number that acts as the threshold between the Low Color and the Mid Color. Values that are the same as the Low Breakpoint value are shown as the Mid Color. |
| Mid Color | Select a color to represent data that falls between the Low Breakpoint and High Breakpoint values. |
| High Breakpoint | The number that acts as the threshold between the Mid Color and the High Color. Values that are the same as the High Breakpoint value are shown as the High Color. |
| High Color | Select a color to represent data that falls above the High Breakpoint value. |

- When you apply more than three conditional formatting rules to a report, conditional formatting can be viewed and edited only in Lightning Experience.
- You can subscribe to reports with conditional highlighting, but conditional highlighting doesn't appear in the subscription email.
- The rounding of data values for conditional formatting differs slightly for Lightning Experience versus Salesforce Classic. The following table shows some sample differences.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:19.72386587771203%">
              <col style="width:33.33333333333333%">
              <col style="width:46.94280078895463%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36829e317">Range</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36829e320">Interpretation in Salesforce Classic</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36829e323">Interpretation in Lightning Experience</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e317 ">&lt;=5</td>

                <td data-label="Interpretation in Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e320 ">All negative values plus positive values up to but not including 5.0</td>

                <td data-label="Interpretation in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e323 ">All negative values plus positive values up to and including 5.99999999</td>

              </tr>
              <tr class="">
                <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e317 ">
                  <p>Classic:</p>
                  <p>Between 5 and 6 </p>
                  <p>Lightning Experience: </p>
                  <p style="margin-bottom:0;">&gt; 5 to 6</p>
                </td>

                <td data-label="Interpretation in Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e320 ">5.00000001 to 6.0</td>

                <td data-label="Interpretation in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e323 ">6.0 to 6.99999999</td>

              </tr>
              <tr class="">
                <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e317 ">&gt; 6</td>

                <td data-label="Interpretation in Salesforce Classic" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e320 ">7.0 and greater</td>

                <td data-label="Interpretation in Lightning Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d36829e323 ">7.0 and greater</td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Build a Report in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&release=264.0.0&type=5 "Report Builder is a drag-and-drop tool for accessing your data quickly and comprehensively. Use it to set up new reports and edit existing ones.")
- [Add a Summary Formula Column to a Report](https://help.salesforce.com/s/articleView?id=analytics.building_custom_summary_formulas.htm&release=264.0.0&type=5 "Before adding a summary formula to your report, be sure to group report data. Summary formula columns require at least 1 group.")