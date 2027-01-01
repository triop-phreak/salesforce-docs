---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a74949f12ff43467e2cdb4a88ea6d2ddfa4c0769957ca2d98ca0362d7cd000cb
title: Case Referral Intake Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_case_referral_intake_editions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_editions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74153ea1c995bf27c25c2433d0fa954f4763de9f96395a39397c92068f9cf54f
description: Review the supported products and editions for Case Referral Intake. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Case Referral Intake Editions and Permissions

Review the supported products and editions for Case Referral Intake. Then learn about how your product handles permissions and how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Public Sector Solutions: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Required Permissions

We recommend that you use permission set groups and muting permission sets to manage user access. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11342e117">Permission Set Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11342e120">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e117 ">
              <p>Case Referral</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e120 ">
              <p>Assign to all users.</p>
              <p style="margin-bottom:0;">Includes the case referral user permission, permission set license, and full
                access to all case referral objects and fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e117 ">
              <p>Industries Assessment</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e120 ">
              <p>Assign to all users.</p>
              <p style="margin-bottom:0;">Provides access to the user permission Discovery Framework Platform User.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e117 ">OmniStudio Admin</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e120 ">Assign to admin users who set up the case referral flows.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e117 ">OmniStudio User</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d11342e120 ">Assign to end users who run the case referral flows.</td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)
- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&language=en_US)
- [Manage Your Site’s Pages and Their Properties in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_manage_pages_overview.htm&language=en_US)