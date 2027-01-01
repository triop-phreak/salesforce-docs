---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 114fb04752a1102e12d7c8211d9e2f62b9f7950b0399034ff023b81cfd0a437c
title: Create Permission Sets for Internal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_permission_sets_for_internal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_permission_sets_for_internal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6df40ce83ad7557baa0a2a603dfad93ccb37ace9ffbf7bf22a5d454461e7adb9
description: Create and assign permission sets for processors and internal reviewers.
products:
  - Education
release: "264"
---
# Create Permission Sets for Internal Users

Create and assign permission sets for processors and internal reviewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152902e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152902e77 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152902e77 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Clone the appropriate permission set for the corresponding internal users.
    - For users that require full access, such as processors, clone the Education Cloud Full Access permission set.
    - For internal reviewers, clone the Education Cloud Reviewer permission set.
3. Enter a label and an API name for the cloned permission set.
4. Save your changes.
5. Select your cloned version of the permission set, and then click **Object Settings**.
6. Click **Document Checklist Item**, and then click **Edit**.
7. For Object Permissions, make sure that Read, Create, Edit, and Delete are enabled, and then save your changes.
8. Similarly, make sure that Read, Create, Edit, and Delete permissions are enabled for these objects.
    - Individual Application Task Item
    - Person Education
    - Person Examination

These permissions also enable processors and reviewers to edit, view, confirm, and submit applications.