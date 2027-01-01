---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6dd8df1efff9a3c2b05e02aaffbae186ec93d24462f9f572687804378beb887
title: Filter Reports Using Field Comparisons with Field-To-Field Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_builder_filtering_field_to_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_builder_filtering_field_to_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fdcf33733d857600b01fa4f1b11cd0740cdd2dbd7622d071f9009dd16177603
description: Field-to-field filters let you filter a report by comparing the values of two different report fields. For example, see cases modified after closing date by filtering on cases with a last modified date after the closed date.
products:
  - Cross Cloud
release: "264"
---
# Filter Reports Using Field Comparisons with Field-To-Field Filters

Field-to-field filters let you filter a report by comparing the values of two different report fields. For example, see cases modified after closing date by filtering on cases with a last modified date after the closed date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44268e86">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44268e86 ">To add or edit a filter:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44268e86 ">
            <dl>

              <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

              <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                <p style="margin-bottom:0;">Report Builder</p>
              </dd>

            </dl>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44268e86 ">To lock or unlock filters so that users can’t edit them while viewing a report in
            Lightning Experience:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44268e86 ">
            <dl>

              <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

              <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                <p style="margin-bottom:0;">Report Builder</p>
              </dd>

            </dl>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44268e86 ">To edit a filter while viewing a report in Lightning Experience:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44268e86 ">Run Reports</td>

        </tr>
      </tbody>
    </table>

Add a field-to-field filter while editing a report.

1. From the Lightning Experience report builder, click **![the filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_filter.png) Filters**. Then, choose a field from the **Add filter...** picklist.
2. If the field you chose to filter on supports field-to-field filters, then set the Type dropdown to **Field**. If the field doesn’t support field-to-field filtering, then the Type dropdown doesn’t appear.
3. Enter filter criteria.
    
    For help with entering filter criteria, see [Filter Operators](https://help.salesforce.com/articleView?id=analytics.filter_operators.htm&type=5&language=en_US) and [Filter Logic](https://help.salesforce.com/articleView?id=analytics.filter_logic.htm&type=5&language=en_US).
4. Optionally, to prevent people from editing a field filter while reading your report in Lightning Experience, check **Locked**.
5. Click **Save**.
6. To read your filtered report, click **Run Report**.

Report data filters based on the criteria you set.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example Say that you want opportunities worth less than projected. You have an opportunity report with fields like Amount and Projected Amount, and State. Apply a field-to-field filter to your report that compares values between Amount and Projected Amount.

1. Click **Add filter...**.
2. Select **Amount**.
3. Set Operator to **less than**, Type to **Field**, and Value to **Projected Amount**. If necessary, clear the default Value by clicking **X**.
4. Click **Apply**.
5. Click **Save**.

Now your report has a field-to-field filter (1) that returns opportunities worth less than projected (2).

![Report with two numbered sections showing a field-to-field filter returning opportunities worth less than projected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_reports_field_to_field_filter.png)

## Get the Most out of Field-To-Field Filters Tips, Limits, and Limitations

As you get ready to add field-to-field filters, review these tips, limits, and limitations.

- Each report supports up to 4 field-to-field filters.
- Field-to-field filters only support these field types:
    - Date
    - Datetime
    - Numeric
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
        
        Note Currency fields are numeric, but if your org has enabled multiple currencies, then you can’t use currency fields (such as Amount) in field-to-field filters.
- Field-to-field filters are unavailable in report types that:
    - Reference an external object
    - Have a "with or without" (outer join) relationship between objects
- Field-to-field filters only compare fields of the same data type. For example, a datetime field can only be compared with another datetime.
- Don’t use the **Equals** or **Not Equals** to filter standard date fields such as Closed Date. The field values are stored with precise date and timestamps, and comparisons of the values often yield unexpected results.
- Joined reports don’t support field-to-field filters. To convert a report with field-to-field filters into a joined report, first remove the field-to-field filter.
- Historical tracking reports support field-to-field filters, but the filter must be based on a history field.
- Field-to-field filters must compare two different fields.
- When a field-to-field filter compares a null value with a non-null value, it returns false or 0. If two null values are compared, then the filter returns true or 1.
- Field-to-field filters aren't available in Salesforce Classic. You can't run or edit reports with field-to-field filters in Salesforce Classic.