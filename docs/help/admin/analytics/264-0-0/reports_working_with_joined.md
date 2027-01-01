---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b95d6d0788b609bead48243652b3ac756c1f168b680e2571b132c36a610ebf62
title: Combine Different Types of Information in a Joined Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_working_with_joined.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_joined.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ec2020f32036bb8afdf326a554f11e0a07fdcd316728d3fc75d69b6063f08aa
description: The joined report format lets you view different types of information in a single report. A joined report can contain data from multiple standard or custom report types. You can turn any existing report into a joined report using the report builder.
products:
  - Cross Cloud
release: "264"
---
# Combine Different Types of Information in a Joined Report

The joined report format lets you view different types of information in a single report. A joined report can contain data from multiple standard or custom report types. You can turn any existing report into a joined report using the report builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d22393e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22393e70 ">To create, edit, and delete joined reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22393e70 ">
            <p>Create and Customize Reports </p>
            <p>AND</p>
            <p style="margin-bottom:0;">Report Builder</p>
          </td>

        </tr>
      </tbody>
    </table>

Joined reports are made up of up to 5 blocks. Each block shows data from one standard or custom report type, so a joined report can include data from up to 5 different report types. Report types can only be joined if they share some common fields with each other. For example, Opportunities and Accounts can be joined because they share the common fields Account Name and Account ID. Each block returns up to 2,000 records, which means that a joined report with 5 blocks can return up to 10,000 records. When you group data, you group data across blocks, which means you can only group data by common fields.

When you filter joined reports, you add filters to each block independent of one another.

You can create the ultimate sales report by building a joined report. Add three blocks to the joined report for a complete view of your operation: Accounts, Opportunities, and Cases.

Or, build a joined report to get the birds-eye-view of your customer service operation. Add three blocks with the Cases report type. Filter block 1 by Status equals Open, block 2 by Status equals In Progress, and block 3 by Status equals Closed.

Joined reports are based on SQL outer join. Each row in the source blocks has a corresponding row in the joined report, regardless of whether all the blocks that make up the joined report have matching data.

For example, here’s a simple joined report that shows Accounts and Cases grouped by Account Name. Each row represents an account. The Accounts data is shown in the left block, and the associated Cases data is shown in the right block. You can see that the first Abbott account has 5 associated cases.

![A joined report showing Accounts and Cases grouped by Account Name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_reports_joined_1.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)

Tip You can show a joined report that includes a chart on a dashboard. Edit the joined report dashboard widget, and select **Use chart as defined in the source report**.

1. **[How Joined Reports Work](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_format_concepts.htm&release=264.0.0&type=5)**  
    A joined report can contain data from multiple standard or custom report types. You can add report types to a joined report if they have relationships with the same object or objects. For example, if you have a joined report that contains the Opportunities report type, you can add the Cases report type as well because both have a relationship with the Accounts object.
2. **[Create a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_create.htm&release=264.0.0&type=5)**  
    With up to five blocks, joined reports let you view different types of information in a single report. Each block shows data from one standard or custom report type.
3. **[Add a Report Type to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_adding_report_types.htm&release=264.0.0&type=5)**  
    Adding a report type lets you expand the set of data available for analysis in a joined report.
4. **[Change the Principal Report Type](https://help.salesforce.com/s/articleView?id=analytics.reports_changing_principle.htm&release=264.0.0&type=5)**  
    The principal report type controls how common fields are named. A joined report must have a principal report type. You can change the principal report type at any time.
5. **[Summary Formulas with Joined Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_csf_joined_reports.htm&release=264.0.0&type=5)**  
    Two types of custom summary formulas are available with joined reports: standard and cross-block.
6. **[Work with Blocks](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_blocks.htm&release=264.0.0&type=5)**  
    Blocks let you create different views of the information contained in a joined report.
7. **[Joined Report Examples](https://help.salesforce.com/s/articleView?id=analytics.reports_examples_joined.htm&release=264.0.0&type=5)**  
    Creating a sales rep performance scorecard, reviewing support cases by status, and predicting your opportunity pipeline are some examples of what you can do with joined reports. Here’s how.
8. **[Joined Report Limits, Limitations, and Allocations](https://help.salesforce.com/s/articleView?id=analytics.reports_unavailable_with_joined_reports.htm&release=264.0.0&type=5)**  
    Most of the things you can do with reports you can also do with joined reports, such as find, add, and remove fields; summarize fields; and run and save reports. However, there are some things you can’t do. When working with Lightning Experience joined reports, there are some Lightning Experience-specific limits and limitations to consider.

#### See Also

- [Build a Report in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&release=264.0.0&type=5 "Report Builder is a drag-and-drop tool for accessing your data quickly and comprehensively. Use it to set up new reports and edit existing ones.")
- [How Joined Reports Work](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_format_concepts.htm&release=264.0.0&type=5 "A joined report can contain data from multiple standard or custom report types. You can add report types to a joined report if they have relationships with the same object or objects. For example, if you have a joined report that contains the Opportunities report type, you can add the Cases report type as well because both have a relationship with the Accounts object.")