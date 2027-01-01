---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3717984d2a3f226813dfeb25fec5cce742b0af41caad6808e14c0d9be3d8eb71
title: Update Profile and Role Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_user_sync_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eabf9d787acaaf7fa6898ff4f250fa0aab493ce9aaff0bde63daa19e8a160f2
description: Salesforce User Sync includes a Map Salesforce Profiles to Account Engagement Roles table on the User Sync tab Account Engagement Settings. An Account Engagement admin can use the table to remap these roles at any time.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Update Profile and Role Mapping

Salesforce User Sync includes a Map Salesforce Profiles to Account Engagement Roles table on the User Sync tab Account Engagement Settings. An Account Engagement admin can use the table to remap these roles at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73692e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73692e47 ">To edit Salesforce User Sync mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73692e47 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
2. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) next to the Salesforce connector, and then select **Edit Settings**.
3. Find the User Sync section.
    
    - In the Lightning app, click the User Sync tab.
    - In Account Engagement, scroll to Salesforce User Sync.
4. Use the dropdowns to map Salesforce profiles to Account Engagement roles.
5. Save your work.

When you update a profile’s mapping, all assigned Account Engagement users with the Salesforce profile are given the new role within 10 minutes. If you have tens of thousands of users, the sync can take up to an hour.

#### See Also

- [Default User Roles](https://help.salesforce.com/s/articleView?id=mktg.pardot_default_user_roles.htm&release=264.0.0&type=5 "Account Engagement includes four default user roles: Administrator, Marketing, Sales Manager, and Sales. You can’t edit the default user roles.")