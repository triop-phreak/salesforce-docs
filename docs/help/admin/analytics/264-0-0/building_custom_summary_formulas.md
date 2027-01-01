---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a332c36da2c4f8c287c499db97ed19f0a5229358468f773e85c192a4b7eba840
title: Add a Summary Formula Column to a Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/building_custom_summary_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.building_custom_summary_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef307fb9f1a80638296d50048557357e27f0368638ca81549da6bbeb97ebb085
description: Before adding a summary formula to your report, be sure to group report data. Summary formula columns require at least 1 group.
products:
  - Cross Cloud
release: "264"
---
# Add a Summary Formula Column to a Report

Before adding a summary formula to your report, be sure to group report data. Summary formula columns require at least 1 group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d24809e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24809e88 ">To create, edit, and delete summary formula columns in private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24809e88 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24809e88 ">To create, edit, and delete summary formula columns in public and private
              reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24809e88 ">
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

Summary formula columns are available in both Lightning Experience and Salesforce Classic. They use the same formula language, so the summary formulas you add in Lightning Experience work in Salesforce Classic, and vice versa.

The steps for adding a summary formula column are a little different depending on whether you’re using Lightning Experience or Salesforce Classic. Follow the instructions based on whether you’re using the Lightning Experience or the Salesforce Classic report builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Summary formulas are powerful and complex. For help with building your formula, refer to [Formula Operators and Functions by Context](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&language=en_US) in Salesforce Help.

If you apply a summary formula column to a second-level grouping and use it as a measure in a chart, the chart won't show results.

The summary formula column appears in your report.

#### See Also

- [Build a Report in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&release=264.0.0&type=5 "Report Builder is a drag-and-drop tool for accessing your data quickly and comprehensively. Use it to set up new reports and edit existing ones.")
- [Evaluate Groups and Totals with Summary Formulas](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_fields_formulas.htm&release=264.0.0&type=5 "Write summary formulas to evaluate a report's group subtotals and grand totals. For example, summary formulas can adjust earnings after tax.")
- [Get the Most Out of Summary Formulas: Tips, Limits, and Limitations](https://help.salesforce.com/s/articleView?id=analytics.reports_csf_tips.htm&release=264.0.0&type=5 "Summary formulas are a powerful reporting technique, but they can be tricky. Here are some tips, limits, and limitations to keep in mind when working with them.")
- [Add a Summary Formula to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_custom_summary_formulas.htm&release=264.0.0&type=5 "Summary formulas in joined reports are just like summary formulas in standard reports, except they can apply to multiple blocks or just one. When you add a summary formula to a block, you specify whether it applies across blocks or only to that block.")

## Add a Summary Formula Column in Lightning Experience

1. Edit or create a report.
2. If necessary, group report data. From the Groups section, select a field from the **Add group...** lookup menu under GROUP ROWS.
3. From the Columns section, click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Summary Formula Column**.
    
    Alternatively, from the Fields pane, under Summary Formulas, click **\+ Create Formula**.
    
    If a summary formula is available, but not yet added as a summary formula column, you can add it from the Fields pane. Under Summary Formulas, click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add**
4. Enter a name for the summary formula column.
5. Choose the Formula Output Type.
6. Enter a summary formula.
    
    For example:
    
    ```
    IF(AMOUNT:SUM < 1000000, AMOUNT:SUM * (1 - 0.15), AMOUNT:SUM * (1 - 0.20))
    ```
7. To see if your formula contains errors, click **Check Syntax**. Resolve any errors.
8. Optionally, enter a description for the formula.
9. If applicable, choose the number of decimal points.
10. Optionally, click **FORMAT** to choose how to format results, how many decimal points to show, and to change where the formula gets applied.
11. Click **Apply**.
12. Click **Save**.

## Add a Summary Formula Column in Salesforce Classic

1. Edit or create a report.
2. If necessary, group report data. Change the format to **Summary**, **Matrix**, or **Joined**, find the field you want to group by, and drop it into the grouping field.
3. From the Fields pane, in the Formulas folder, click **Add Formula**.
4. Enter a name for your formula column. The label must be unique. Optionally, enter a description.
5. From the Format dropdown list, select the appropriate data type for your formula based on the output of your calculation.
6. From the Decimal Places dropdown, select the number of decimal places to display for currency, number, or percent data types. This setting is ignored for currency fields in multicurrency organizations. Instead, the Decimal Places for your currency setting apply.
7. Set the Where will this formula be displayed? option. The formula calculation displays in the report at the level you select. To display the formula calculation at every level, including the Grand Total, select All summary levels.
8. Build your formula.
    1. Select one of the fields listed in the **Summary Fields** dropdown list. This field's value is used in your formula.
    2. Select a summary type for use in your formula. This option isn't available for Record Count.
        
         
        | Summary Type | Description |
        | --- | --- |
        | **Sum** | The summary value of data in a field or grouping of fields. |
        | **Largest Value** | The largest value of data in a field or grouping of fields. |
        | **Smallest Value** | The smallest value of data in a field or grouping of fields. |
        | **Average** | The average of data in a field or grouping of fields. |
    3. To add operators (like > or <) to your formula, click **Operators**.
    4. Select the function category (All, Logical, Math, or Summary), choose the function you want to use in your formula, and click **Insert**.
    5. Repeat these steps as necessary.
9. To see if your formula contains errors, click **Check Syntax**. If there are errors, the cursor highlights them.
10. Click **OK**.
11. Click **Save**.