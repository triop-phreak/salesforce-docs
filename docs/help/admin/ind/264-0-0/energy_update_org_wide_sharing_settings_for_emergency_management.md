---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 671b2137ee46f13500c9b6b13decc6b8d4a4faff2fc324e12f05d5d4ce3c21ed
title: Update Org-Wide Sharing Settings for Emergency Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_update_org_wide_sharing_settings_for_emergency_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_update_org_wide_sharing_settings_for_emergency_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bbdf6060d3618acd9d977ccb65541c1d31f1f97600821d11383e26eb485ab75
description: Ensure that dispatchers and service resources have the access they need to run callouts by setting the org-wide defaults for Emergency Management objects. Because multiple users update resource callout records during an event, those records require broader access.
products:
  - Energy and Utilities
release: "264"
---
# Update Org-Wide Sharing Settings for Emergency Management

Ensure that dispatchers and service resources have the access they need to run callouts by setting the org-wide defaults for Emergency Management objects. Because multiple users update resource callout records during an event, those records require broader access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d69735e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69735e72 ">To update org-wide sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69735e72 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and select Sharing Settings.
2. In the Organization-Wide Defaults section, select **Edit**.
3. Set the Default Internal Access for these objects to **Public Read Only**, and Default External Access to **Private**.
    
    - Work Order
    - Service Appointment
    - Work Type
    - Service Territory
    - Pay Grade
4. Set the Resource Call Out object Default Internal Access to **Public Read/Write** and Default External Access to **Private**.
5. Save your changes.

After you save the Sharing Settings, dispatchers can read and update resource callout records, and users have read access to the related Field Service records that the callout process uses.

For information on using the Field Service mobile app, see [Using the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_use_app.htm&language=en_US).