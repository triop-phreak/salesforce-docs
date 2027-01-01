---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fea999a84024fb09d884c52660d379bdb279b8ffc1a4487cd6713a74dca87043
title: Considerations for Page Hierarchy and URL Conflicts in Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_page_management_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_page_management_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90f6a79c52f0992d0bde22fd0427f89b1da9a5ee4405437544cd30d37dfb8153
description: When you create and organize pages in your Experience Builder site, some pages behave differently than others. Keep these page management considerations in mind when you use the Page Action menu.
products:
  - Experiences
release: "264"
---
# Considerations for Page Hierarchy and URL Conflicts in Experience Builder

When you create and organize pages in your Experience Builder site, some pages behave differently than others. Keep these page management considerations in mind when you use the Page Action menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76418e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76418e68 ">To customize or publish an Experience Cloud site:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76418e68 ">
            <ul>
              <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                of the site<p>OR</p>
              </li>

              <li>View Setup and Configuration AND be a member of the site AND have appropriate
                <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Page Level Limits

You can have up to six levels of pages when you use the Page Action menu to add subpages or move pages. Because of this limit, the option to add a subpage or move a page within your page hierarchy is disabled from the Page Action menu.

When you create an object page, a page base (1) is created on one level, and the Detail, List, and Related List subpages (2) are created on a second level. When you create a content page, its Content Detail subpage is also on the second level.

![Account object and Account detail pages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_object_and_standard_page.png)

Because object and content pages take up two levels, adding them under the fifth level of an existing hierarchy exceeds the level limit of six pages. When a page is on the fifth level of the page hierarchy, you can only add a standard page as a subpage. The object and content pages are disabled and can’t be added.

![Object and content pages disabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_object_and_content_disabled.png)

## Dynamic URL Conflicts

Some preconfigured pages (1) in your site contain a dynamic portion in the page URL, indicated with specific parameters (2).

![preconfigured page with dynamic URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_dynamic_URL.png)

To avoid URL conflicts, the Add Subpage option is always disabled for these pages, and other pages can’t be moved under them.

## URL Conflicts Between Sites

If you host multiple sites on the same Salesforce-managed domain, be sure to review your site URLs for conflicts, as it’s possible to configure the same URL for pages on two different sites.

Let’s say you use https://ExperienceCloudSitesSubdomain.force.com for Site A’s homepage, and https://ExperienceCloudSitesSubdomain.force.com/products for Site B’s homepage. If you create a page on Site A that uses the subpath /products, that page and Site B’s homepage both use the URL https://ExperienceCloudSitesSubdomain.force.com/products.

In this scenario, a site visitor can only access the Site A page through a navigation menu on Site A. If a site visitor navigates to http://ExperienceCloudSitesSubdomain.force.com/products any other way, they’re directed to Site B’s home page.

## General URL Conflicts

A page that exists at the same level as another page with the same base URL (1) and has a dynamic URL (2) can’t have subpages.

![Account Detail Page base URL and dynamic URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_base_and_dynamic_URL.png)

![Account standard page base URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_account_standard_base_URL.png)

In this example, the Account standard page and the Account object page have the same base URL, /account/. To prevent URL conflicts, the Add Subpage feature is disabled for the Account standard page.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip To add a subpage when this feature is disabled for a standard page, you can change either page’s base URL. To change the standard page’s base URL, first, go to Page Settings from the Page Action menu, then click **Change URL**. You can also change the other conflicting page’s URL because all related subpages are updated with the new URL.

Now let’s say the Account standard page is a subpage of another standard page in your site.

When the Account standard page has no subpages of its own, you can move the Account object page under the Experience page as an immediate subpage. Here, the Account standard and Account object pages can exist on the same level within a single page hierarchy.

![Account standard page as a subpage of Experience standard page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_account_standard_as_subpage.png)

But if the Account standard page has a subpage, the Account object can’t be in the same page hierarchy at the same level as the Account standard page. In this case, the base URLs of both pages conflict, which means that you can’t move the Account object page under the Experience page. When you click Move Page for the Account object page, the Experience standard page and its subpages are disabled as destinations.

![Experience page is disabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_experience_page_disabled.png)

The Add Subpage option is always disabled for pages with dynamic URLs, such as object and content pages, to avoid URL conflicts with their default subpages.

## Move Page Conflicts

From the Select a destination dialog, you can select a parent page to move your selected page under. Some pages are disabled because they can’t be parent pages for the page that you want to move.

![Some pages are disabled when you move a page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_move_page_errors.png)

Some possible reasons include:

- Page Level Limits: You can’t move a page under a parent page that results in a page hierarchy exceeding six levels. Say you want to move a page with a subpage, such as an object page, under a new parent page. You can only select a destination page up to the fourth level because the object page’s current page hierarchy consists of two pages. Moving it to a fifth (1) or sixth (2) level page exceeds the six-level limit of the new parent page’s hierarchy.
    
    ![6th level of page hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_move_page_page_level_limit.png)
    
    ![You can only move object page up to the fourth level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_move_page_error_page_level_limit.png)
- URL conflicts: Review the suggestions in Dynamic and General URL Conflicts to easily move pages around in your site.
- Some pages are always top level and can’t have subpages: Examples include the Home, Login, and Flow pages, as well as pages in the B2B template: Checkout, Flow, Order, and Confirmation. You can’t move these pages or move other pages under them.

From the Select a destination dialog, you can move a page to the top level when you click the site name (1) and then click Move to Root (2).

![Move to root button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_move_to_root.png)

The Move to Root button is disabled if a page is already at the top level in your page hierarchy. It’s also disabled when the page you want to move has a URL conflict with an existing top-level page. Review the suggestions under General URL Conflicts to move your page to the top level.