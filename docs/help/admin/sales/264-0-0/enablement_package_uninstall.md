---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bee407cf2f847dd6cc52a559fa3f237cc6a8dcb88ad71f556445711d26da9220
title: Uninstall Packaged Enablement Programs and Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_package_uninstall.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_package_uninstall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b19700fc374574c5423504415f8e4a4bd3d9a1ec3244cf32393f73e80495e75
description: To remove Enablement programs and all dependencies that were installed from a managed package, first deactivate the dependencies and delete the program. Then uninstall the managed package.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Uninstall Packaged Enablement Programs and Dependencies

To remove Enablement programs and all dependencies that were installed from a managed package, first deactivate the dependencies and delete the program. Then uninstall the managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2220e100">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2220e100 ">To modify Enablement programs and measures:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2220e100 ">
              <p>Design and Deliver Enablement Programs</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement Lite
                Programs</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2220e100 ">To modify assessment surveys:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2220e100 ">Manage Assessment Surveys default permission set (part of the Enablement Resources
              Manager permission set group)</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2220e100 ">To unpublish Digital Experiences content:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2220e100 ">Content Manager contributor role in the Enablement workspace in Digital
              Experiences</td>
          </tr>
        </tbody>
      </table>

1. Make sure that no users are enrolled in the program and that the program is unpublished. See [Unpublish Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_program_unpublish.htm&release=264.0.0&type=5 "For major changes to published programs, such as adding or removing program items, updating parameters for outcomes or milestones, or updating exercise content, first unpublish the program.").
2. Edit the program and delete the outcome and milestones that reference Enablement measures that were packaged with the program.
3. Edit the program and delete exercises that reference Digital Experiences content, assessment surveys, or custom content sources.
4. In the Surveys app, archive assessment surveys that were packaged with the program.
5. In the Digital Experiences app, unpublish content that was packaged with the program.
6. Delete the program.
7. Uninstall the managed package that installed the program.

#### See Also

- [Installing Enablement Programs from Managed Packages](https://help.salesforce.com/s/articleView?id=sales.enablement_package.htm&release=264.0.0&type=5 "Quickly bring programs to life in minutes by installing programs and all their dependencies, including measures and exercise content, from second-generation managed packages.")
- [Remove Users from an Enablement Program](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_unassign.htm&release=264.0.0&type=5 "Remove enrolled and assigned users from an Enablement program when it no longer pertains to them or has reached the enrollment limit. You can manually select the users that you want to remove, or filter them by profile, role, and public group.")
- [Unpublish Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_program_unpublish.htm&release=264.0.0&type=5 "For major changes to published programs, such as adding or removing program items, updating parameters for outcomes or milestones, or updating exercise content, first unpublish the program.")