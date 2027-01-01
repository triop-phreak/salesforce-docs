---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a4bca98c93e755007606d4a3336d8bcdc49854c1f03d774f1a2602f4c61ef46
title: Give Partner Portal Users Access to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_access_to_partner_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_access_to_partner_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba77be9ac576a1dee6db7603be606bcc03a3d436fc249cf61bb831ca1e3e0158
description: To ensure that partner users can securely connect their external calendars and prevent access issues, assign them the right permission set.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Give Partner Portal Users Access to Einstein Activity Capture

To ensure that partner users can securely connect their external calendars and prevent access issues, assign them the right permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong> with PartnerEAC add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with PartnerEAC add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59905e82">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59905e82 ">To assign permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59905e82 ">Assign Permission Sets</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59905e82 ">To create permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59905e82 ">Manage Profiles and Permission Sets</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59905e122">License or Edition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59905e125">Permission Sets That Include the Einstein Activity Capture Permission</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License or Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d59905e122 ">
            <p>Sales</p>
            <p>Performance or Unlimited editions</p>
            <p style="margin-bottom:0;">Sales Cloud Einstein</p>
          </td>

          <td data-label="Permission Sets That Include the Einstein Activity Capture Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d59905e125 ">
            <p>PartnerEacUserPsl</p>
            <p style="margin-bottom:0;">To
              assign these permission sets to users, see <a href="https://help.salesforce.com/s/articleView?id=sales.eac_prm_setup_assign_perm.htm&amp;release=264.0.0&amp;type=5" title="To make sure that your partner portal users can connect their external calendars, assign them the required permission set and add them to a configuration.">Assign Einstein Activity Capture Permission to Partner Portal Users</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Assign Einstein Activity Capture Permission to Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_prm_setup_assign_perm.htm&release=264.0.0&type=5 "To make sure that your partner portal users can connect their external calendars, assign them the required permission set and add them to a configuration.")
- [Configure Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_configure_eac_for_partner_users.htm&release=264.0.0&type=5 "Configure Einstein Activity Capture so partner portal users can connect their external calendars for appointment scheduling.")
- [Setup Considerations for Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_considerations_for_partner_users.htm&release=264.0.0&type=5 "Before setting up Einstein Activity Capture for partner users, review requirements, limitations, and other information about how it works.")
- [Calendar Sync for Partners](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_partners.htm&type=5&language=en_US)