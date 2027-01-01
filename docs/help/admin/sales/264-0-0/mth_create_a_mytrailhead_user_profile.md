---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78aa486cec4e53eb960cfb4747e23b1b3060678b1056d2633f77bee9531ca725
title: Enablement Site User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_create_a_mytrailhead_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_create_a_mytrailhead_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeddf180d213a09aa68cfdcb47bd4143b2e146b27cf9c0401b02dff1db1fb13d
description: When a user logs in to your enablement site for the first time, the authentication provider that you configured determines whether the user must create a profile to access your site.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Site User Profile

When a user logs in to your enablement site for the first time, the authentication provider that you configured determines whether the user must create a profile to access your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25560e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d25560e61 ">This topic supports these enablement site
            roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25560e61 ">
            <ul>
              <li>Salesforce Admins</li>

              <li>Learners</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Salesforce Identity for Enablement

If your enablement site uses Salesforce Identity for Enablement authentication, a user isn’t required to create a profile to access content.

- If the user is already logged in to Salesforce and clicks a link to your enablement site, the user goes directly to your site.
- If the user isn’t logged in to Salesforce and clicks a link to your enablement site, the user first navigates to an authentication page to enter credentials. The authentication page is set up by an admin when you configure your enablement site. This page is either the standard Salesforce login page or an Experience Cloud site login.

## Trailblazer.me (TBID)

If your enablement site uses TBID authentication, a user is required to create a profile. Users can use their Salesforce credentials to set up a profile, but there are a few things to keep in mind.

- If a user follows a single sign-on (SSO) link to access your enablement site for the first time, the SSO link associates the user’s profile with their Salesforce login credentials.
- If the user already has a Trailhead profile associated with their personal email address, they can register for your enablement site separately using their Salesforce login credentials. After they register, they can connect their account to their existing Trailhead profile from the Settings page in the user menu.
    
    ![Sales Enablement avatar menu as it appears to users of Trailblazer.me, highlighting the Settings entry](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/create_profile_avatar_menu.png)

#### See Also

- [Considerations for Selecting an Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_considerations_for_choosing_mytrailhead_identity.htm&release=264.0.0&type=5 "To help you determine which authentication provider is right for your company’s enablement site, review how each provider affects your learning and enablement strategy. We recommend that all new enablement sites choose Salesforce Identity for Enablement.")
- [Enablement Site User Menu Items](https://help.salesforce.com/s/articleView?id=sales.mth_user_menu.htm&release=264.0.0&type=5 "The menu that appears when a user clicks their avatar contains items for navigating different parts of your enablement site.")
- [Create SSO Links to Enablement Site Content (Trailblazer.me)](https://help.salesforce.com/s/articleView?id=sales.mth_build_sso_link_to_mytrailhead_content.htm&release=264.0.0&type=5 "If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).")