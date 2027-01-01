---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52d3ed6684b450380a6021b07fc056157604a53867ccdffd9ae3f864b2306e3
title: CSV File Format for Importing Employee Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_dei_import_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_dei_import_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb8090a48441d965fb02472d87fbdc6e3068530fab60db037036692867554bb9
description: Import data from an external source to show relevant metrics in the Employee Insights dashboard.
products:
  - Net Zero
release: "264"
---
# CSV File Format for Importing Employee Data

Import data from an external source to show relevant metrics in the Employee Insights dashboard.

Create a CSV file with the following column headers, in this order, and using the exact names provided.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_important.png)

Important Column headers are case-sensitive, and column values vary based on the organization

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Our platform provides you with the option to track data that you deem appropriate. We don't mandate or require you to enter any specific data. The decision to enter and track information, as well as the nature and extent of that data, rests solely with you.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:44.171779141104295%">
        <col style="width:55.82822085889569%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22522e45">CSV Column Header</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22522e48">
            <p style="margin-bottom:0;">Column Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Gender</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the gender of the employee. For example, Male, Female, and Nonbinary.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Ethnicity</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the ethnicity of the employee. For example, Caucasian, Pacific Islander,
              and Latinx. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Region</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the region of the employee. For example, North America, Asia-Pacific
              (APAC), and Europe.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Country</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the country of the employee. For example, France, India, and the United
              States. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">State</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the state of the employee. For example, California, Washington, and Utah.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">JobDomain</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the job domain of the employee. For example, Marketing, Sales, and
              Finance. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">OrganizationalRank</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the organizational rank of the employee. For example, Director, Vice
              President, and Senior Director. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">IsPeopleManager </p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates whether the employee manages other people. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">IsDisabled</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates whether the employee is a person with a disability.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">IsLgbtq</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates whether the employee belongs to the LGBTQ+ community.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Veteran</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates whether the employee is a veteran.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">TotalCompensation</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the overall remuneration, including salary, benefits, and bonuses, that
              an employee receives for their work.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Salary</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the fixed regular payment that an employee receives for their work.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Bonus</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the additional payment that an employee receives, beyond their regular
              salary.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">Equity</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the shares of the company that an employee receives.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="CSV Column Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e45 ">
            <p style="margin-bottom:0;">OtherCompensation</p>
          </td>

          <td data-label="Column Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d22522e48 ">
            <p style="margin-bottom:0;">Indicates the other benefits that an employee receives beyond their basic salary.
              For example, incentives, allowances, and stock options.</p>
          </td>

        </tr>
      </tbody>
    </table>

Here’s a sample CSV for importing employee data. ![DEI CSV Sample](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/net_zero_admin/images/dei_csv_file_sample.png)