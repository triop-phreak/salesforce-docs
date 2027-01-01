---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4802ca3bcb6d3b9628c467585ccd2bdf8f363ae06c3ad6d2180783b78361c114
title: Upgrade Experience Cloud User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_upgrade_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_upgrade_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d410c0d01357ea17dfcbcf7a8540c1ba3bbda0afde6770d432cca3cd4b3616e9
description: Upgrading an Experience Cloud user license allows you to give them access to more data within your site. With the right combination of permissions via the user’s new license, profile, role, and permission sets, you can preserve the user’s record and Chatter history.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Upgrade Experience Cloud User Licenses

Upgrading an Experience Cloud user license allows you to give them access to more data within your site. With the right combination of permissions via the user’s new license, profile, role, and permission sets, you can preserve the user’s record and Chatter history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7890e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">To create or edit customer users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">
              <p>Manage External Users</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Customer Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">“Manage Profiles and Permission Sets”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">To log in as a partner or customer user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">
              <p>Manage External Users</p>
              <p>OR</p>
              <p>Manage Customer Users</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span> The
                    Manage Customer Users permission is on by default for standard
                    users.</div>
                </div>
              </div>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on Accounts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">To allow portal users to upgrade to Partner or Customer licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7890e81 ">Allow LitePortalUser Upgrade</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Community licenses are used to access Experience Cloud sites.

Before you upgrade a user’s license, review [which user licenses can be upgraded](https://help.salesforce.com/s/articleView?id=platform.networks_license_upgrade_eligible.htm&release=264.0.0&type=5 "In general, you can upgrade from most customer licenses to the Customer Community Plus or Partner Community licenses.").

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click **Edit** next to the user you want to upgrade.
3. Select the new license, profile, and role for the user.
4. Optionally, specify a new profile and role.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If the account the user belongs to has no roles, we create one behind the scenes and assign the lowest role that exists in the hierarchy. If the account does have roles, you must choose one and assign the lowest role that exists in the hierarchy.
5. Save your changes.

#### See Also

- [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5 "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.")
- [Experience Cloud Licenses Eligible for Upgrades](https://help.salesforce.com/s/articleView?id=platform.networks_license_upgrade_eligible.htm&release=264.0.0&type=5 "In general, you can upgrade from most customer licenses to the Customer Community Plus or Partner Community licenses.")