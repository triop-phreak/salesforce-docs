---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b12838de4f106a68b4525e1887b68b6f01eb2de96f0f37f5055e395f9bb3f13
title: Validation Rules, Report Types, and Reports for Program Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_rules_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_rules_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70b16a3231f00fd49358ec59b2ef88ec8ad204264ba62a9dbceef4808e056b5e
description: To enforce good practices and consistency when you enter data, add validation rules. To analyze your Program Management data, create report types and reports.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Validation Rules, Report Types, and Reports for Program Management

To enforce good practices and consistency when you enter data, add validation rules. To analyze your Program Management data, create report types and reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10900e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">To customize Program Management objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">To create validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">Customize Application user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">To create and update report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">Manage Custom Report Types user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">To create, edit, and delete reports in private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">Create and Customize Reports user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10900e64 ">
              <p>Report Builder system permission</p>
              <p>OR</p>
              <p style="margin-bottom:0;"> Report Builder (Lightning Experience) user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

The Program Cohort and Benefit Schedule objects have fields related to the number of participants. To make sure that the Maximum Member Count remains more than or equal to the Current Member Count, a field that summarizes the number of participants in the cohort, configure a validation rule. You can do the same for the Maximum Participant Count on Benefit Schedule. For more information, see [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5&language=en_US).

After you create validation rules that ensure good data hygiene, create reports that analyze data and provide insight into your organization's program management work. Start by creating custom report types for Program Management objects. For example, to see accounts that have enrolled in programs, create a custom report type with Accounts as the primary object and Program Enrollments as the next object in the object relationship hierarchy. For more information, see [Set Up a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US) and [Analyze Your Data](https://help.salesforce.com/s/articleView?id=analytics.analytics_landing_page.htm&type=5&language=en_US). To understand how Program Management objects are connected, see [Program Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_pm_data_model.htm).