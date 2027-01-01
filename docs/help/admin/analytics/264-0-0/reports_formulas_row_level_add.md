---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dc793e547f3a105c2d7fb16e22d5fc5e6d614e9c986cf87bc13ce9fd370b688
title: Write a Row-Level Formula
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_formulas_row_level_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_formulas_row_level_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a970b0084126c56c0f84cf87bb75f9a228caf7953ffd1b31310402f7e0b97d49
description: Writing a row-level formula adds a row-level formula column to your report that makes calculations on every report row. Write row-level formulas directly in the Lightning report builder.
products:
  - Cross Cloud
release: "264"
---
# Write a Row-Level Formula

Writing a row-level formula adds a row-level formula column to your report that makes calculations on every report row. Write row-level formulas directly in the Lightning report builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d78395e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78395e88 ">To create, edit, and delete formulas in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78395e88 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78395e88 ">To create, edit, and delete formulas in public and private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78395e88 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                  <p style="margin-bottom:0;">Report Builder OR Report Builder (Lightning Experience)</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

Here's how to add a row-level formula to a report.

1. Create or edit a report.
2. From the Columns section of the Outline pane, click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_builder_group_menu_arrow.png)** | **Add Row-Level Formula**.
    
    ![Adding a row-level formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_formulas_row_level_1.png)
3. From the Edit Row-Level Formula Column window, enter a **Column Name** (2), choose a **Formula Output Type** (3), and write a **Formula** (4). Optionally, enter a **Description** and set the number of **Decimal Points**.
    
    To test your formula for errors, click **Validate**. If necessary, resolve any errors. Then, click **Apply** (5).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)
    
    Tip For a little row-level formula inspiration, see [Examples: Evaluate Each Record in Reports with Row-Level Formulas](https://help.salesforce.com/s/articleView?id=analytics.reports_formulas_row_level_examples.htm&release=264.0.0&type=5 "\"How many days did it take each opportunity to close? Which case subjects mention the word widget?\" Here's how to write row-level formulas that answer these business questions, and others.") in Salesforce Help.
    
    To learn more about writing formulas, see [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5&language=en_US) in Salesforce Help.
    
    ![Writing a row-level formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_formulas_row_level_2.png)
4. The row-level formula appears as a column on the report (6).
    
    ![A row-level formula in a report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_formulas_row_level_3.png)
5. To save and run the report, click **Save & Run**.

The report now features a row-level formula.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Row-level formulas are supported only in reports that don't include external objects.