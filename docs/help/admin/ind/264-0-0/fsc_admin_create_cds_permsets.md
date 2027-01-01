---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ed0810771c4a84222541530baff995cfadc3e930ca294f5d93f9b926cc7c0c
title: Create Permission Sets for Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_cds_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_cds_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16a44f05c97268a2c936702d8a5f62f0f9d1d81f00200d8d0ca002e39a6ec29
description: Create a permission set for users who configure Financial Services Cloud and Compliant Data Sharing and another permission set for Compliant Data Sharing users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Permission Sets for Compliant Data Sharing

Create a permission set for users who configure Financial Services Cloud and Compliant Data Sharing and another permission set for Compliant Data Sharing users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1182e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1182e105 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1182e105 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Configure Compliant Data Sharing
                System Permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
2. Create a permission set for users who configure and manage participant roles and participant groups.
    1. Click **New**.
    2. Enter a label, such as Compliant Data Sharing Manager.
        
        A unique API Name is provided automatically but you can change it.
    3. Enter a description for the permission set.
    4. Select a license.
    5. Set License to **Compliant Data Sharing**, and then click **Save**.
    6. On the Permission Sets Setup page, click the name of your new permission set, if it isn’t already displayed.
    7. On the Compliant Data Sharing Manager Permission Set page, under System, click **System Permissions**, and then click **Edit**.
    8. Select the **Enabled** checkbox to enable the **Configure Compliant Data Sharing** permission.
    9. (Optional) Under System, deselect the **Enabled** checkbox to disable the **Use Compliant Data Sharing** permission.
    10. Click **Save**. If a confirmation window appears, click **Save**.
3. Create a permission set for Compliant Data Sharing users.
    1. On the Permission Sets Setup page, click **New**.
    2. Enter a label, such as Compliant Data Sharing User.
    3. Enter an API Name or use the default.
    4. Enter a description.
    5. Set License to **Compliant DataSharing**, and then click **Save**.
    6. Under System, click **System Permissions**, and then click **Edit**.
    7. Enable the Use Compliant Data Sharing permission.
    8. Click **Save**. If a confirmation window appears, click **Save**.
4. Assign the permission sets to users.

#### See Also

- [Assign Permissions to Users for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_assign_perms.htm&release=264.0.0&type=5 "To let users configure and use the Compliant Data Sharing feature, assign them appropriate permission.")