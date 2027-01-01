---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d3f0d7ccc94e89ae5fc571858d5fd00f83e572e7225dcbb0e673e891b2f379a
title: Assign Einstein Activity Capture Permission to Partner Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_prm_setup_assign_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_prm_setup_assign_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b5bf6c9b722c0123df77bbea38f1776d9546f17dcd0dd910c403908580e3590
description: To make sure that your partner portal users can connect their external calendars, assign them the required permission set and add them to a configuration.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Einstein Activity Capture Permission to Partner Portal Users

To make sure that your partner portal users can connect their external calendars, assign them the required permission set and add them to a configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with PartnerEAC add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101563e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101563e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101563e72 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101563e72 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101563e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find. Then, select **Permission Sets**.
2. Click the PartnerEACUser permission set.
3. Click **Manage Assignments** and assign the permission set to users.

#### See Also

- [Give Partner Portal Users Access to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.eac_access_to_partner_users.htm&release=264.0.0&type=5 "To ensure that partner users can securely connect their external calendars and prevent access issues, assign them the right permission set.")
- [Configure Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_configure_eac_for_partner_users.htm&release=264.0.0&type=5 "Configure Einstein Activity Capture so partner portal users can connect their external calendars for appointment scheduling.")
- [Setup Considerations for Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_considerations_for_partner_users.htm&release=264.0.0&type=5 "Before setting up Einstein Activity Capture for partner users, review requirements, limitations, and other information about how it works.")
- [Calendar Sync for Partners](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_partners.htm&type=5&language=en_US)