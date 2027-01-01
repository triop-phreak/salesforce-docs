---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 302010e5eee9bdfeb3ca5aa86a2e0cbc6c2f087eadc79e477884ec1d60a92f5d
title: Assign Permission Sets to Users Working in DevOps Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_assign_permission_sets_to_users_working_in_devops_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_permission_sets_to_users_working_in_devops_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ed6c5248c3037f24f2236c0bf0ff4152bfbdfa03369dac691987e27b29b59b9
description: DevOps Testing includes two permission sets based on user roles and responsibilities. The permission sets include individual user permissions and object permissions.
products:
  - Salesforce Platform
release: "264"
---
# Assign Permission Sets to Users Working in DevOps Testing

DevOps Testing includes two permission sets based on user roles and responsibilities. The permission sets include individual user permissions and object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37556e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37556e77 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37556e77 ">DevOps Testing Manager</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d37556e100">Permission Set</th>
          <th class="slds-cell-wrap" scope="col" id="d37556e103">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Permission Set" headers="d37556e100"><dfn>DevOps Testing Manager</dfn></td>
          <td class="slds-cell-wrap" data-label="Description" headers="d37556e103">Provides read-write access to most of the objects. The DevOps_Testing_Manager
            permission set includes these user permissions.<a name="devops_testing_assign_permission_sets_to_users_working_in_devops_testing__ul_q24_3yy_52c"><!-- --></a>
            <ul id="devops_testing_assign_permission_sets_to_users_working_in_devops_testing__ul_q24_3yy_52c">
              <li>Add and sync test providers.</li>

              <li>Create, edit, enable, or disable quality gate rules.</li>

              <li>Assign test suites and quality gate rules to specific DevOps events.</li>

              <li>Run test suites both manually and through events in DevOps Center (for users with
                pipeline access in DevOps Center).</li>

            </ul>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Permission Set" headers="d37556e100"><dfn>DevOps Testing User</dfn></td>
          <td class="slds-cell-wrap" data-label="Description" headers="d37556e103">Provides limited write access, but grants read access to most objects. The
            DevOps_Testing_User permission set includes these user permissions.<a name="devops_testing_assign_permission_sets_to_users_working_in_devops_testing__ul_g13_tyy_52c"><!-- --></a>
            <ul id="devops_testing_assign_permission_sets_to_users_working_in_devops_testing__ul_g13_tyy_52c">
              <li>View test providers, assignments, and quality gate rules, but not change them.</li>

              <li>View tests and test suites, but not change them.</li>

              <li>Run test suites both manually and through events in DevOps Center (for users with
                pipeline access in DevOps Center).</li>

              <li>View test results.</li>

            </ul>
          </td>
        </tr>
      </tbody></table>

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. Select **DevOps\_Testing\_Manager** or **DevOps\_Testing\_User** based on your requirements.
3. Click **Manage Assignments**, and then **Add Assignments**.
4. Select the checkboxes next to the names of the users that you want to assign to the permission set, and click **Assign**.
5. Click **Done**.