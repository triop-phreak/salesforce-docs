---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c468e1862ca9ac99c73a28a5e1d60bf0e3e8cff4311934fadfbe19944161ae3
title: Assign Household API Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_assign_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_assign_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a632d8570938b9d813a264d85f8ad19682ad4ee761ff623453680ff02d8e4e41
description: Confirm that Record Aggregation Access permission is assigned to users.
products:
  - Financial Services
release: "264"
---
# Assign Household API Permissions

Confirm that Record Aggregation Access permission is assigned to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77785e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77785e69 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77785e69 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
        </tbody>
      </table>

Record Aggregation Access permission is automatically enabled in the Financial Services Cloud Extensions permission sets. Assign a permission set to users who configure Household API Setup or create and assign a permission set that contains only Record Aggregation Access permission.

1. Create a permission set with the Record Aggregation Access permission enabled.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click **Clone** next to a permission set that contains Financial Services Cloud Extensions.
    3. Enter a label for your permission set, such as FSC Record Aggregation Access.
    4. Clear the API name field and then tab to the next field, so the API name fills in automatically.
    5. (Optional) Change the Description field if desired.
    6. (Optional) Change the Description field if desired.
    7. (Optional) Change the Description field if desired.
    8. Click **Save**.
    9. In the Permission Sets list, click the name of the permission set you just created to edit it.
    10. Click **System Permissions** and then click **Edit**.
    11. Enable the permission Record Aggregation Access and click **Save**.
2. Assign the new permission set to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Click the name of the permission set that you created earlier, such as **FSC Record Aggregation Access**.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the checkbox for each user who uses the features, and then click **Assign**.