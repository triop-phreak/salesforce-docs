---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c83d4df646ae64cef5f1aa150908674ed9bc79a9ae805b88e170b50f71b798e8
title: Filter Reports by Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_builder_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_builder_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1005aa346a4a3805e63423182cb549ec565f26bd4e6ec9853e2204a085069fa7
description: Filter a report by value when you want to define the filter criteria yourself. For example, filter for opportunities worth more than $50,000.00, cases that mention word "widgets" in the subject, or Accounts located in California.
products:
  - Cross Cloud
release: "264"
---
# Filter Reports by Values

Filter a report by value when you want to define the filter criteria yourself. For example, filter for opportunities worth more than $50,000.00, cases that mention word "widgets" in the subject, or Accounts located in California.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d68921e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68921e88 ">To add or edit a filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68921e88 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68921e88 ">To lock or unlock filters so that users can’t edit them while viewing a report in
              Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68921e88 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68921e88 ">To edit a filter while viewing a report in Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68921e88 ">Run
              Reports</td>

          </tr>
        </tbody>
      </table>

In Salesforce Classic, filter your report from the report builder.

In Lightning Experience, there are two ways to filter reports: either from the Report Builder or while viewing a report. To add or edit report filters, use the Report Builder. To edit existing, unlocked report filters while you’re reading a report, run the report and then edit filters directly from the filters pane (![the filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_filter.png)). You can edit existing filters from the filters pane, but you can’t add new ones.

Each report supports up to 20 field filters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note In Lightning Experience, these filters are available in the Report Builder, but aren’t shown in the filter panel when viewing a report. Even though the filters aren’t shown, they still filter the report.

- Row limit filters
- Historical field filters

These filters appear in the filter panel when viewing a report but aren’t editable.

- Cross filters
- Chart filters

1. From the Lightning Experience report builder, click **![the filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_icon_filter.png) Filters**. Then, choose a field from the **Add filter...** picklist.
    
    From the Salesforce Classic report builder, open the **Add** dropdown menu and select a filter type:
    
    - **Field Filter** to filter on fields. For example, use a field filter to filter by Account Name equals Acme.
        
        In Lightning Experience, you can personalize field filters for user fields such as Account Owner or Created By. To restrict the results to the currently sign-in user, select the relative value option.
    - **Filter Logic** to customize how existing filters apply to your report. Each filter is assigned a number. To get your report to return records that meet the criteria of Filter 1 and either Filter 2 or Filter 3, use this filter logic: Filter 1 AND (Filter 2 OR Filter 3). Filter logic requires at least one field filter.
        
        To add filter logic in the Lightning Experience report builder, click **![the filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Add Filter Logic**.
    - **Cross Filter** to filter on one object’s relationship to another object. Cross filter on Accounts with Opportunities so that your report only returns Accounts that have Opportunities. Add a subfilter to a cross filter to further filter by the second object. For example, the Opportunity subfilter Amount greater than 50000 causes your report to return Accounts that have Opportunities worth more than $50,000.00.
        
        Cross filters aren’t available in the Lightning Experience report builder.
    - **Row Limit** to limit the number of report results in tabular reports. To see which five Accounts have the largest annual revenue, set a row limit of Top 5 Accounts by Annual Revenue.
        
        Row limit filters aren’t available in the Lightning Experience report builder.
    
    Standard filters, such as date filters, are applied by default to most objects. Look for them underneath the Add dropdown menu and customize them as necessary. Different objects have different standard filters.
2. Enter filter criteria.
    
    For help with entering filter criteria, see [Filter Operators](https://help.salesforce.com/articleView?id=analytics.filter_operators.htm&type=5&language=en_US) and [Filter Logic](https://help.salesforce.com/articleView?id=analytics.filter_logic.htm&type=5&language=en_US).
3. Optionally, to prevent people from editing a field filter while reading your report in Lightning Experience, check **Locked**.
4. Click **Save**.
5. To read your filtered report, click **Run Report**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example Say that you want your team to call new leads at companies with more than 100 employees located in California, Arizona, or Nevada. You have a leads report with fields like Lead Status, Number of Employees, and State. Your report gives a complete overview of your entire company’s leads. But you only want to see _new_ leads that _have more than 100 employees_ and are _located in California_. Apply these filters to your report:

- Lead Status equals New
- Number of Employees greater than 100
- State includes California, Arizona, Nevada

Now your leads report returns only the leads you need.