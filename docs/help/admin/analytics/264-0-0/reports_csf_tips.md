---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73281536abda896af66ce2a3c337710ffc4f8613f68cf3d5a1875f3481ab6abf
title: "Get the Most Out of Summary Formulas: Tips, Limits, and Limitations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_csf_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_csf_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2df312d48c8958c6ead58320b408abe13d669b6fdb85f91c6c410bdf2162365e
description: Summary formulas are a powerful reporting technique, but they can be tricky. Here are some tips, limits, and limitations to keep in mind when working with them.
products:
  - Cross Cloud
release: "264"
---
# Get the Most Out of Summary Formulas: Tips, Limits, and Limitations

Summary formulas are a powerful reporting technique, but they can be tricky. Here are some tips, limits, and limitations to keep in mind when working with them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d36418e86">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36418e86 ">To create, edit, and delete summary formula columns in private reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36418e86 ">
            <dl>

              <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

              <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

            </dl>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36418e86 ">To create, edit, and delete summary formula columns in public and private
            reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36418e86 ">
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

Functions for use with summary formulas in reports are available under the function category. Select a function, then click **Help on this function** for information.

- Summary level formulas don’t support date or date-time functions or fields.
- A summary formula can't reference another summary formula. Nor can a summary formula reference a row-level formula.
- You can’t group report data by summary formula columns.
- You can’t filter report data by summary formula columns.
- You can’t reorder summary formula columns.
- Before adding a summary formula column, group report data at least one time.
- Summary formulas can contain 3900 or fewer characters.
- Regardless of the summary formula data type, your summary formula can contain fields of different data types, including: number, currency, percent, and checkbox (true/false) fields. For example, a summary formula in an Opportunities with Partners report can reference opportunity Amount or Stage Duration, as well as account Annual Revenue.
- In Salesforce Classic, dashboard and report charts that display values from summary formulas display decimal places using your default currency setting instead of what you specified for the formula. For example, if the summary formula specifies zero decimal places, no decimal places appear in columns, but chart values show the number of decimal places specified for your default currency (usually two decimal places). This limit applies to currencies, numbers, and percentages.
- When a field is deleted or is unavailable (for example, because of field-level security), all summary formulas that contain the field are removed from the report.
- The summary types Sum, Largest Value, Smallest Value, and Average aren’t available for use with the Record Count field.
- The Smallest Value summary type includes blank (null) or zero values in the summary formula calculation if these values are present in your report data.
- The Largest Value summary type includes the largest blank (non-null) value present in your report data.
- Percents are represented as decimals in summary formulas. 20% is represented as 0.20.
- Operators can be used to give fields in summary formulas a negative value. For example: {!EMPLOYEES:SUM} + - {!SALES:SUM}.
- For summary formulas on reports that are grouped by rows and columns (matrix reports), Salesforce calculates results for all formulas where the Where will this formula be displayed? option isn’t set to All summary levels. The formula determines the value returned. If null is returned, the cell is empty.
- Summary fields can display up to 21 digits. If a summary field has more than 21 digits, an accurate result might not be displayed. If “#Too Big!” appears in a report cell, check your formula for calculations that could result in more than 21 digits. Avoid multiplying large numbers, raising a large number to a power, or dividing by a very small number.
- Formulas treat blank (null) report cells as zero values.
- “#Error!” displays on report cells whenever an error occurs while calculating a formula’s value. “#Error!” also displays when formulas divide by zero. To resolve the error, check your formula and provide an alternative value.
- Cross-block summary formulas are available for joined reports.

#### See Also

- [Add a Summary Formula Column to a Report](https://help.salesforce.com/s/articleView?id=analytics.building_custom_summary_formulas.htm&release=264.0.0&type=5 "Before adding a summary formula to your report, be sure to group report data. Summary formula columns require at least 1 group.")
- [Summary Formulas with Joined Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_csf_joined_reports.htm&release=264.0.0&type=5 "Two types of custom summary formulas are available with joined reports: standard and cross-block.")
- [Add a Summary Formula to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_custom_summary_formulas.htm&release=264.0.0&type=5 "Summary formulas in joined reports are just like summary formulas in standard reports, except they can apply to multiple blocks or just one. When you add a summary formula to a block, you specify whether it applies across blocks or only to that block.")