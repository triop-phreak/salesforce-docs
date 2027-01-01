---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af69342836eef70b6d940e70e953f1fb4f7a382b2e081f5023a5177a7f8d9a0d
title: Choose a Report Type in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_builder_selecting_a_report_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_builder_selecting_a_report_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4edd5020e7cccb5fae109ea2c94aa76db4fb04df0d24bbd1df6dbf9880edade8
description: The report type you choose determines which records and fields appear in your report. For example, the Opportunities report type gives you access to Opportunity records and fields like Amount, Stage, and Type.
products:
  - Cross Cloud
release: "264"
---
# Choose a Report Type in Salesforce Classic

The report type you choose determines which records and fields appear in your report. For example, the Opportunities report type gives you access to Opportunity records and fields like Amount, Stage, and Type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d23084e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23084e91 ">To run reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23084e91 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Run Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23084e91 ">To schedule reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23084e91 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Schedule Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23084e91 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23084e91 ">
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

There are two types of report types: standard report types and custom report types.

Standard report types give you access to most Salesforce data. For example, the Opportunities report type gives you access to Opportunity records and fields in your report. If you’re going to report on Opportunity Amounts or Probability or Type, then Opportunities is the report type is for you.

Custom report types give you access to custom objects in Salesforce, or custom views of standard objects (like Opportunities), which your administrator configures. For example, your administrator can create a custom report type that gives access to Opportunities, plus related fields from Products. With that custom report type, you can easily report on Opportunities for a given product.

1. From the Reports tab, click **New Report**.
2. Select the report type, and then click **Create**. You can’t change the report type after the report is created.

The report builder opens, granting access to records and fields based on your selected report type.

#### See Also

- [Set Up a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US)
- [Why doesn’t my report return the data I expect?](https://help.salesforce.com/s/articleView?id=analytics.faq_reports_why_doesnt_my_report.htm&release=264.0.0&type=5 "Check your filters, groupings, fields, report type, and role or user hierarchy to make sure that you are asking the right questions of your data.")