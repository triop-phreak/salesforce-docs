---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f82cae2b813bc844d11cfb863ce9155d2dd76bcae60cd8bf46192efb07632a
title: Care Plans Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_editions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c8410b1a9c64ef68ca73553488885af3b1ab73e7f02041941a0e3e9fc9a225c
description: Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Care Plans Editions and Permissions

Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Public Sector Solutions: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Required Permissions

We recommend that you use permission set groups and muting permission sets to manage user access. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:42.857142857142854%">
          <col style="width:57.14285714285714%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15073e114">Permission Set Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15073e117">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e114 ">
              <p>Care Plans Access</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e117 ">
              <p>Assign to all care plans users.</p>
              <p style="margin-bottom:0;">Includes the care plans user permission, permission set license, and full access
                to the care plans and case objects and fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e114 ">
              <p>Advanced Program Management</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e117 ">
              <p>Assign to all care plans users.</p>
              <p style="margin-bottom:0;">Includes the user permission, permission set license, and object access for
                benefits, cases, cohorts, complaints, goals, programs, and recurring
                schedules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e114 ">
              <p>Action Plans</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e117 ">
              <p>Assign to all care plans users.</p>
              <p style="margin-bottom:0;">Includes the action plans user permission, permission set license, and access to
                action plan objects and fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e114 ">
              <p>Interaction Summary</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d15073e117 ">
              <p>Assign to all care plans users.</p>
              <p style="margin-bottom:0;">Includes the Interaction Summary and Interest Tags user permissions and
                permission set licenses, and full access to the Interaction Summary and Interest
                Tag objects.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)