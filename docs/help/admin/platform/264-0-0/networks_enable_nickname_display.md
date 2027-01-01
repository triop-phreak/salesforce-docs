---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b93cb027f751341ada308b3a0519761c49a2458ba9179a30701a28356abaa18e
title: Show Nicknames Instead of Full Names in an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_enable_nickname_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_enable_nickname_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c6ccf2058ceafc65fff0a8bd66fe6568b87b581482f2f018940a4c4e4a7e92f
description: Enabling nickname display in your Experience Cloud site allows more privacy and protects member identities. This protection is especially helpful in a public site where unregistered visitors can access member profiles.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Show Nicknames Instead of Full Names in an Experience Cloud Site

Enabling nickname display in your Experience Cloud site allows more privacy and protects member identities. This protection is especially helpful in a public site where unregistered visitors can access member profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69483e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69483e75 ">To enable nickname display:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69483e75 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the Experience Cloud
                site</p>
            </td>

          </tr>
        </tbody>
      </table>

All users have nicknames by default, which they can modify by going to **Your Name** | **Settings** in their user profile.

1. Open Experience Workspaces.
2. Click **Administration** | **Preferences**.
3. Select **Show nicknames**, then click **Save**.

Nicknames appear in place of first and last names in almost all locations in the Experience Cloud site. For example, they appear in feeds, list views, groups, search results, recommendations, private messages, and on user profiles and files. The Salesforce mobile app and any sites activated using Experience Builder templates show nicknames as well.

When your users make API calls from a site with nicknames enabled, you can hide the first and last name fields in SOAP API for Experience Cloud site users. Enable the **Hide first and last name fields in the SOAP API for site users, when making API calls from within a site with nicknames enabled** setting in **Setup** | **Digital Experiences** | **Settings**.

A few restrictions to keep in mind about nickname display:

- Records and user lookups on records show full names. Keep in mind, though, that you can control record and user visibility with sharing rules.
- Mobile notifications in the Salesforce mobile app show full names. You can turn off mobile notifications in the app to avoid this display.
- Searches by first, last, and full names aren’t restricted and return matches, but the search results display only nicknames. Global search auto-complete recommendations show any first, last, and full names that the user has searched by or accessed via a record or another location. The recent items list also shows first, last, and full under the same conditions.
- For email notifications only, when a user belongs to multiple Experience Cloud sites within an org, the Show nicknames setting for the user’s default site takes precedence. If the Show nicknames setting is disabled in the default site, then regardless of which site a user accesses, email notifications display the user’s full name. For other types of notifications, the Show nicknames setting is enforced on a site-by-site basis. This means that the setting is applied according to the configuration of the site a user accesses, even if the user’s default site has a different configuration.
- If the “Show nicknames” setting is enabled, but the “Require permission to view record names in lookup fields” setting is disabled, this behavior applies:
    - Direct queries, such as `SELECT Name FROM User`, return nicknames.
    - Relationship queries, such as `SELECT Owner.Name FROM Contact`, return full names.
    - Relationship queries that reference multiple fields, such as `SELECT Owner.Name, Owner.Email FROM Contact`, return nicknames.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Contact Salesforce Support if you want Experience Cloud site users to see nicknames in notifications shown in a site. Some notification types don't support nicknames, and always show first and last names instead.

#### See Also

- [Configure Settings in Your Administration Workspace](https://help.salesforce.com/s/articleView?id=experience.networks_customize_miscellaneous.htm&type=5&language=en_US)