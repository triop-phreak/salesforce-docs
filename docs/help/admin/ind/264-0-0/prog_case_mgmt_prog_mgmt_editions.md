---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7411f991deb30b59f78d2a8e2b82dc5df298ec0747a06dc250376555cc59b0d
title: Program Management Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_editions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f31d808743f69ecd044dc0a4cad7b5165f0c5b41cb734606020938cf4307818
description: Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Program Management Editions and Permissions

Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Public Sector Solutions: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Net Zero Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Net Zero Cloud Growth</td></tr></tbody></table>

## Required Permissions

We recommend that you use permission set groups and muting permission sets to manage user access. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:46.666666666666664%">
          <col style="width:53.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17828e132">Permission Set Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17828e135">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e132 ">
              <p>Advanced Program Management</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e135 ">
              <p style="margin-bottom:0;">Assign to all users who work with Program and Case Management.</p>
              <p style="margin-bottom:0;">This
                permission set includes user permission, permission set license, and object access
                for benefits, cases, cohorts, complaints, goals, programs, and recurring
                schedules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e132 ">
              <p>Net Zero Cloud Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Manager</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e135 ">
              <p style="margin-bottom:0;">Assign to all Net Zero cloud users who work with Program and Case
                Management.</p>
              <p style="margin-bottom:0;">This permission set includes user permission and object access for
                programs and initiatives.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e132 ">Program and Case Management for Experience Cloud</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e135 ">Assign to all users who access Program and Case Management features on an
              Experience Cloud site.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e132 ">
              <p style="margin-bottom:0;">Program Management Guest Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17828e135 ">
              <p style="margin-bottom:0;">Assign to the Guest User profile and include Program, Benefit, Benefit Type, Benefit Schedule,
                Benefit Session, and Referral object sharing for unauthenticated users to browse
                programs and benefits on an Experience Cloud site.</p>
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