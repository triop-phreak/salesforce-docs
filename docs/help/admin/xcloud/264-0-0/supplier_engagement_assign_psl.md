---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79f048c931331f9572aa1509ef8fdbe612aa4a6efe3d996d167b423cb1bafced
title: Assign Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_assign_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_assign_psl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f92b4d6ad458657452e4855d40538dbaccdc3b2fd84c03e070cc8b5bec9fd5f9
description: Assign the right permission set licenses so that internal users and supplier portal users can access Supplier Engagement.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Assign Permission Set Licenses

Assign the right permission set licenses so that internal users and supplier portal users can access Supplier Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d700e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d700e67 ">To assign permission set licenses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d700e67 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in the **Quick Find** box, enter Users, and then select **Users**.
2. Select the user who requires access.
3. In the **Permission Set License Assignments** section, select **Edit Assignments**.
4. For internal users, assign the **Supplier Management User** permission set license, then assign the **Supplier Onboarding** permission set.
5. For supplier portal users, assign the External Supplier Management User License permission set license.
    
    Confirm the user also has a Power Partner or Partner Community base license. Assign the permission set itself later, in Configure the Supplier Portal, using a cloned copy of Suppliers Onboarding to Site rather than the original.
6. Save the assignment.
7. Repeat for each user who configures or uses Supplier Engagement.

The two permission sets grant equivalent user permissions, scoped to where the user works:

  
| Permission Set | Permission Set License | User Permissions Granted |
| --- | --- | --- |
| Supplier Onboarding | Supplier Management User | Manage Supplier Programs, Manage Supplier Targets, Manage Sustainability Unit of Measure, Onboard Suppliers |
| Suppliers Onboarding to Site | External Supplier Management User License | Manage Supplier Programs on Site, Manage Supplier Targets on Site, Onboard Suppliers to Site |

The Supplier Onboarding permission set grants Read, Create, Edit, and Delete object permissions on Accounts, Contacts, Suppliers, Sustainability Scorecards, Programs, Program Initiatives, Supplier Products, and related objects. The Suppliers Onboarding to Site permission set, used by external supplier portal users, grants more limited access: Read only on Accounts, Contacts, Programs, and Program Initiatives, and Read and Edit (no Create or Delete) on Suppliers, Sustainability Scorecards, Supplier Products, and Program Enrollment.

Users can access Supplier Engagement features after their permission set license assignment is saved.