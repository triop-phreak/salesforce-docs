---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6430bab2c94d7f96a3f597c73687a33c624b23c99322f4380f0cd3d4a111e717
title: Create Custom Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_perms_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80311e2d417d80320c2139e852bc991c40eb3957d35405bcbe909a9dc8de457c
description: Create custom permissions to give users access to custom processes or apps.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create Custom Permissions

Create custom permissions to give users access to custom processes or apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">In Group and
                Professional Edition organizations, you can’t create or edit custom permissions,
                but you can install them as part of a managed package.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33703e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33703e81 ">To create custom permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33703e81 ">Manage Custom Permissions</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Custom Permissions in the Quick Find box, then select **Custom Permissions**.
2. Click **New**.
3. Enter the permission information:
    
    - Label—the permission label that appears in permission sets
    - Name—the unique name that’s used by the API and managed packages
    - Description—optionally, a description that explains what functions the permission grants access to, such as “Approve time-off requests.”
    - Connected App—optionally, the connected app that’s associated with this permission
4. Click **Save**.

On the custom permission's detail page, you can edit or clone the permission.

#### See Also

- [Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&release=264.0.0&type=5 "Use custom permissions to give users access to custom processes or apps.")
- [Add or Remove Required Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_required_perms.htm&release=264.0.0&type=5 "A required custom permission is a custom permission that must be enabled when the parent custom permission is enabled. For example, you could have a custom permission “Approve Time-Off Requests” and specify that it requires the custom permission “Submit Time-Off Requests.”")