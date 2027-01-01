---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08f958025f37e3fb6b1a3374d07d9b1383f3b9df8bd5f9b5c2a5effbdb8c0252
title: Considerations for Connecting Your Enablement Site to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_community_user_experience_on_mth.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_community_user_experience_on_mth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02b644b10957c8ec62554f608ae6838641b775f8b659d1665fa29eaf6b9c0b1a
description: Before you enable Experience Cloud site members for your enablement site, review the impacts of some key decisions on your implementation. Evaluate how connecting your enablement site to an Experience Cloud site and how your authentication provider affect the user experience for Experience Cloud site members.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Connecting Your Enablement Site to an Experience Cloud Site

Before you enable Experience Cloud site members for your enablement site, review the impacts of some key decisions on your implementation. Evaluate how connecting your enablement site to an Experience Cloud site and how your authentication provider affect the user experience for Experience Cloud site members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15394e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e61 ">This topic supports these enablement site roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e61 ">Salesforce Admins</td>

        </tr>
      </tbody>
    </table>

## Authorized Users and Authentication Providers

To access to your enablement site, an Experience Cloud site member:

- Must be able to access your enablement site's login URL
- Must be assigned to a permission set that meets both of these criteria:
    - Uses the Enablement Sites (myTrailhead) license
    - Enables access to at least one content collection

You can enable external learners with either of the supported authentication providers: Salesforce Identity for Enablement or Trailblazer.me (TBID). But the authentication provider that you select determines whether your enablement site can support internal users from your Salesforce org and external users who are Experience Cloud site members.

 
| Authentication Provider | Users Supported |
| --- | --- |
| Salesforce Identity for Enablement | We recommend that your enablement site supports only internal users or external users, but not both. To support external users, you can use your Experience Cloud site’s login URL as the Salesforce Identity for Enablement authentication page URL. But doing so restricts the users who can log in to your enablement site to only Experience Cloud site members. |
| TBID | Your enablement site can support both internal and external users. |

## Links to Enablement Site Content from an Experience Cloud Site

You can embed a link to your enablement site in your Experience Cloud site. What happens when an Experience Cloud site member follows a link to your enablement site depends on which authentication provider your enablement site uses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15394e171">Consideration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15394e174">Salesforce Identity for Enablement (Recommended)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15394e177">TBID</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e171 ">A member of a <code>.my.site.com</code> domain site can follow
              embedded links.</td>

            <td data-label="Salesforce Identity for Enablement (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e174 ">Yes</td>

            <td data-label="TBID" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e177 ">Yes, but requires <a href="https://help.salesforce.com/s/articleView?id=sales.mth_build_sso_link_to_mytrailhead_content.htm&amp;release=264.0.0&amp;type=5" title="If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).">building single sign-on (SSO)
                links</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e171 ">A member of a <code>.force.com</code> domain site can follow
              embedded
              links.</td>

            <td data-label="Salesforce Identity for Enablement (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e174 ">Yes</td>

            <td data-label="TBID" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e177 ">Yes, but requires <a href="https://help.salesforce.com/s/articleView?id=sales.mth_build_sso_link_to_mytrailhead_content.htm&amp;release=264.0.0&amp;type=5" title="If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).">building single sign-on (SSO)
                links</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e171 ">A member of a custom domain site can follow embedded
              links.</td>

            <td data-label="Salesforce Identity for Enablement (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e174 ">Yes</td>

            <td data-label="TBID" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e177 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e171 ">An Experience Cloud site member’s credentials allow access to your enablement site and
              Trailhead content.</td>

            <td data-label="Salesforce Identity for Enablement (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e174 ">No. An Experience Cloud site member can access only your enablement site. To access
              Trailhead content, the site member can set up their own account and profile on
              Trailhead.</td>

            <td data-label="TBID" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e177 ">Yes. An Experience Cloud site member can access your enablement site and Trailhead,
              and they can <a href="#mth_community_user_experience_on_mth__merged_profile">track points
                and badges with a single, unified profile</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e171 ">An Experience Cloud site member navigates directly to your enablement site after
              clicking an embedded link.</td>

            <td data-label="Salesforce Identity for Enablement (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e174 ">Yes. An Experience Cloud site member is authenticated into your enablement site with
              their site credentials. They don’t log in to your enablement site separately.</td>

            <td data-label="TBID" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e177 ">
              <ul>
                <li>Yes, if the Experience Cloud site member already has a Trailhead account linked to the
                  email address used for logging in to the Experience Cloud site.</li>

                <li>No, otherwise. The site member is prompted to create a Trailhead account and profile
                  before they can navigate to your enablement site.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e171 ">An Experience Cloud site member sees Trailhead branding when they navigate to your
              enablement site.</td>

            <td data-label="Salesforce Identity for Enablement (Recommended)" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e174 ">No</td>

            <td data-label="TBID" class="slds-cell-wrap" style="vertical-align:top;" headers="d15394e177 ">
              <ul>
                <li>No, if the Experience Cloud site member already has aTrailhead account linked to the
                  email address used for logging in to the Experience Cloud site.</li>

                <li>Yes, otherwise.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Merged Profile with TBID Authentication for Multiple Experience Cloud Sites

When your enablement site uses TBID authentication, an Experience Cloud site member has a single, merged profile for logging into both your enablement site and Trailhead. If the member has access to multiple Experience Cloud sites, the member’s profile can show different points and badges data, depending on where they’re logged in.

For example, let’s say that a user is a member in two Experience Cloud sites, using the same email address. Here’s how the member’s points and badges appear:

- When the member is logged in to the first Experience Cloud site and navigates to your enablement site, they see only the points and badges earned from the first site.
- When the member is logged in to the second Experience Cloud site and navigates to your enablement site, they see only the points and badges earned from the second site.

## Branding Configuration Conflicts

The company branding options that you configure for your enablement site can conflict with your Experience Cloud site’s branding settings.

Logo, Banner, and Color

On your enablement site, your logo appears at the top of every page and your custom banner image appears on the Today page. Your company color appears on the enablement site navigation tabs and in certain page headers. But you can’t otherwise change the appearance of your enablement site. For example, you can customize the text in the page header on the learning page on your Experience Cloud site, but you can’t change the page headers on your enablement site.

Help Icon

If you customize the URL for the help icon on your enablement site, you can direct users to your own help site. If you don’t customize the help icon URL, your users are directed to the Salesforce Trailblazer Community.

#### See Also

- [Enablement Site User Menu Items](https://help.salesforce.com/s/articleView?id=sales.mth_user_menu.htm&release=264.0.0&type=5 "The menu that appears when a user clicks their avatar contains items for navigating different parts of your enablement site.")
- [Considerations for Selecting an Authentication Provider](https://help.salesforce.com/s/articleView?id=sales.mth_considerations_for_choosing_mytrailhead_identity.htm&release=264.0.0&type=5 "To help you determine which authentication provider is right for your company’s enablement site, review how each provider affects your learning and enablement strategy. We recommend that all new enablement sites choose Salesforce Identity for Enablement.")
- [Create SSO Links to Enablement Site Content (Trailblazer.me)](https://help.salesforce.com/s/articleView?id=sales.mth_build_sso_link_to_mytrailhead_content.htm&release=264.0.0&type=5 "If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).")
- [Customize the URLs for the Help and Logout Landing Pages](https://help.salesforce.com/s/articleView?id=sales.mth_customize_urls_help_logout_landing.htm&release=264.0.0&type=5 "You can direct your enablement site users to your own help site, instead of Salesforce Help, when they click the help icon. And when your users log out of your enablement site, you can designate the page where they land.")
- [Brand Your Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_customize_mth_with_your_branding.htm&release=264.0.0&type=5 "When you configure your enablement site, you can apply your company’s visual identity, such as logo, primary color, and banner image. You can also customize the links that appear in the footer of each page. And you can designate the pages where your users land when they log out or click the Help icon. These customizations persist across your enablement site.")