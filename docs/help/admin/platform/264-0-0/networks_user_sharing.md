---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12426d22dca3315bddc7d3277fdbd3549326ac14f3f9499f5b9974834dddfaba
title: Control Which Users Experience Cloud Site Users Can See
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_user_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_user_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6e596efb569fcc2080abecfbb704c50523a4a0997b4227c502388d0c85e29d7
description: With user sharing, you decide whether all users in an Experience Cloud site are visible to each other.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Control Which Users Experience Cloud Site Users Can See

With user sharing, you decide whether all users in an Experience Cloud site are visible to each other.

When setting up sharing for external users, you have three settings to consider. These settings take effect only when the org-wide default external access for the User object is set to Private. If the org-wide external default for the User object is set to Public Read Only, all users can see one another, regardless of site-specific user visibility settings enabled.

Portal User Visibility: If enabled, portal users in the same customer or partner portal account can see each other, regardless of the organization-wide defaults. Partner users with a Partner Community license or equivalent can also see the Salesforce user who owns their partner portal account.

Site User Visibility: This setting controls whether user sharing is available for authenticated users in your org’s sites. If enabled, you have the option of selecting **See other members of this site**, which turns visibility on or off, on a site-by-site basis.

Guest User Visibility: The **Let guest users see other members of this site** setting controls whether user sharing is available for unauthenticated (guest) users in your Experience Cloud sites. You grant guest user visibility on a site-by-site basis by selecting **Let guest users see other members of this site**, which turns visibility on or off.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If users have been shared with other users via manual sharing or other sharing rules, they still see one another regardless of site or portal user visibility settings. Users who have been shared with other users must be members of a site to be accessible by another member.

Let’s see how Portal User Visibility and Site User Visibility work together in authenticated use cases.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note There’s no site filter for sites built with Salesforce Tabs + Visualforce. There’s also no site filter in searches or API calls in sites created with any template. For example, Acme has two sites: one built on Salesforce Tabs + Visualforce and one built on Aura. Joe is a member of both sites. Mary is only a member of the Aura site, which has Site User Visibility enabled. Joe has access to Mary in the Salesforce Tabs + Visualforce site, even though Mary isn’t a member of that site.

Similarly, in searches and API calls, site users have access to other site users, even if they’re not members of the same site. Users can see the names of other site users. However, when they hover over their names, they can’t see any details about the user if they’re not members of the same site. Accessing a user’s detail page is also restricted to users who are members of the same site.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.43713733075435%">
          <col style="width:25.145067698259187%">
          <col style="width:19.342359767891683%">
          <col style="width:33.07543520309478%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8531e77">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8531e79">Site User Visibility</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8531e82">Portal User Visibility</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8531e85">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e77 ">Scenario 1</td>

            <td data-label="Site User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e79 ">Disabled</td>

            <td data-label="Portal User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e82 ">Disabled</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e85 ">Experience Cloud site users are visible only to themselves.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e77 ">Scenario 2</td>

            <td data-label="Site User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e79 ">Disabled</td>

            <td data-label="Portal User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e82 ">Enabled</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e85 ">Experience Cloud site users can see other Experience Cloud site users in the
              same account and the same site they’re a member of. </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e77 ">Scenario 3 (Salesforce Tabs + Visualforce Sites)</td>

            <td data-label="Site User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e79 ">Enabled</td>

            <td data-label="Portal User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e82 ">Disabled</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e85 ">
              <p>Users who are members of more than one site can see all users in all sites
                they’re members of when using Salesforce Tabs + Visualforce sites that have Site
                User Visibility enabled. </p>
              <p style="margin-bottom:0;">This visibility is also true in API calls and searches
                on the site. Site members can’t see the user details of members who aren’t in the
                current site they’re viewing, nor can they see other site members belonging to the
                same account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e77 ">Scenario 3 (LWR and Aura Sites)</td>

            <td data-label="Site User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e79 ">Enabled</td>

            <td data-label="Portal User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e82 ">Disabled</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e85 ">
              <p>Experience Cloud site users can see all other Experience Cloud site users as
                long as they’re members of the same site, but they can’t see users belonging to the
                same account. </p>
              <p style="margin-bottom:0;">Users who are members of more than one site can see all users in
                all sites they’re members of in API calls and searches on the site. Site members
                can’t see user details of members who aren’t in the current site they’re viewing.
                They also can’t see other site members belonging to the same account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e77 ">Scenario 4 (Salesforce Tabs + Visualforce Sites)</td>

            <td data-label="Site User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e79 ">Enabled</td>

            <td data-label="Portal User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e82 ">Enabled</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e85 ">
              <p>Users who are members of more than one site can see all users in all sites
                they’re members of when using Salesforce Tabs + Visualforce sites. </p>
              <p style="margin-bottom:0;">This
                visibility is also true in API calls and searches on the site. Site users can’t
                see the user details of members who aren’t in the current site they’re viewing.
                They can see users who are part of the same account in the site they’re all
                members of.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e77 ">Scenario 4 (LWR and Aura Sites)</td>

            <td data-label="Site User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e79 ">Enabled</td>

            <td data-label="Portal User Visibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e82 ">Enabled</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d8531e85 ">
              <p>Experience Cloud site users can see all other Experience Cloud site users as
                long as they’re members of the same site. </p>
              <p style="margin-bottom:0;">Users who are members of more than one
                site can see all users in all sites they’re members of in API calls and searches
                on the site. They can also see users who are part of the same account in the site
                they’re all members of.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If the View All Users permission is selected on a profile, Experience Cloud site users with that profile are able to see all users in the org.

- **[Control User Visibility in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_community_user_visibility.htm&release=264.0.0&type=5)**  
    Change your org’s settings to control your Experience Cloud site’s user visibility for authenticated members and guest users.
- **[Site User Visibility Best Practices for Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_user_visibility_best_practices.htm&release=264.0.0&type=5)**  
    Site members and guest users must often see one another in a public setting. Guest user visibility is useful when you implement a public forum, like a self-service community, or build a public-facing app, like ideas. Keep these guest user visibility practices and considerations in mind when setting up your public-facing forum or site.