---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9e211202c1b7b4c875b19a216d7c1570421155660d7d36015a6d0b04472b921
title: Assign Permissions for the Report First Notice of Loss for Homeowners Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_home_fnol_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e0e3581a5ce57cef404af21b69939e778583d85af01beda22b2062d93fdbd1d
description: To use the Report First Notice of Loss for Homeowners service process, assign the relevant permissions to your users.
products:
  - Financial Services
release: "264"
---
# Assign Permissions for the Report First Notice of Loss for Homeowners Service Process

To use the Report First Notice of Loss for Homeowners service process, assign the relevant permissions to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161008e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161008e69 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161008e69 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission set licenses.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. In the list view, click the user’s name to view the user details page.
    3. Scroll down to the Permission Set Assignments section, and then click **Edit Assignments**.
    4. Select **Industry Service Excellence, Industries Service Process, Omnistudio User**, and **Financial Services Cloud Extension or FSC Service or Financial Services Cloud Standard** permission sets, and then click **Add**.
    5. Save your changes.
        
        Make sure to set default record type for users by checking the box next to the Account object.
2. Configure field-level security for the Case Source field on the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **Case Source**, and click **Set Field-Level Security**.
    5. Select **Visible** and deselect **Read-Only** for the profiles.
    6. Save your changes.
3. Update object permissions.
    1. In Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **Edit**.
    3. In Standard Object Permissions, select **Read, Create, Edit, Delete**, and **View All Records** for Document Checklist Items object.
    4. Save your changes.
    5. Complete these steps for Insurance Policy, Claims, Insurance Policy Assets, Claim Participants objects.