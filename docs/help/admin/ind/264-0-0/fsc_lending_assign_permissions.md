---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c63b27478544240c70f00522efeccb08866e2ee71438ea97f6f52cd8133d1f2
title: Assign Digital Origination for Lending Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9d6283c2f3609439f7ed3ea42ad645db4935be8fdbdc098acbaa77844a493aa
description: Assign Digital Lending permission sets to the users who set up Digital Origination for Lending.
products:
  - Financial Services
release: "264"
---
# Assign Digital Origination for Lending Permissions

Assign Digital Lending permission sets to the users who set up Digital Origination for Lending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101923e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101923e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101923e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Digital Lending permissions:

  
| Permission | Description | Information |
| --- | --- | --- |
| Digital Lending User | Grants user to access to Digital Lending specific features. | Enabled by default in the Digital Lending permission set. |
| Digital Lending Edit Read-Only Party Related Records | Grant access to edit Party related records when Read Only is selected on the corresponding Party record and turn on read-only Digital Lending party-related records. | Turned off by default in the Digital Lending permission set. |
| Digital Lending India Admin User | Allow user access to Digital Lending India admin-specific features. | Turned off by default in the Digital Lending permission set. |
| Digital Lending Admin User | Allow user access to Digital Lending admin-specific features. | Turned off by default in the Digital Lending permission set. |
| Digital Lending Workbench | Grants access to digital lending workbench features. | Turned off by default in the Digital Lending permission set. |

1. Assign Digital Lending permission set to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click the **Digital Lending** permission set.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the checkbox next to each user that you want to assign the permission set to, and then click **Assign**.
2. Clone and assign the Digital Lending permission set to Salesforce Admin users, read-only users, and workbench users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click **Clone** next to the Digital Lending permission set.
    3. Enter a label and unique API name.
    4. (Optional) Change the description field.
    5. Click **Save**.
    6. In the permission sets list, click the name of the permission set you created.
    7. Click **System Permissions**.
    8. Click **Edit**.
    9. Turn on **Digital Lending Admin User** permissions.
    10. Click **Save**.
    11. From Setup, in the Quick Find box, enter Permission Sets, and then click the permission set you created.
    12. Click **Manage Assignments**, and then click **Add Assignments**.
    13. Select the checkbox for each user who needs the features, and then click **Assign**.
    14. Similarly, complete the steps to create and assign read-only user and workbench user permission sets.

#### See Also

- [_Salesforce Help_: Assign Roles and Permissions](https://help.salesforce.com/s/articleView?id=service.workdotcom_queue_assignroles.htm&type=5&language=en_US)