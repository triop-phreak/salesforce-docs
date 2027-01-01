---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc0174ed31488ba13fee324c93db75de07dc0c47e49fd9e490bae2665081b151
title: "Theme Guidance: Search Component"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_theme-g-search.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_theme-g-search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb33094b77eedf51ea739832a8c1bc21a6b7c54fe9dee907c8312ccc78e2af76
description: Multiple search components and placement options give you flexibility to design the right experience for your customers.
products:
  - Experiences
release: "264"
---
# Theme Guidance: Search Component

Multiple search components and placement options give you flexibility to design the right experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22174e71">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22174e71 ">To customize or publish an Experience Cloud site:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22174e71 ">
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

Pre-built themes offer the flexibility to have a search-first approach. This approach encourages customers to enter questions first to find answers rather than navigate through menus and pages.

![Hero with search first approach](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_theme-searchfirst.png)

But you can also have search in your header. To avoid confusion and clutter, if you’re using the hero with search turned on, deselect search to hide it in your header. Themes with heroes have secondary layouts for the non-Home pages. That’s why search is on by default in the header of your other non-login pages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Remember that Login pages have their own specific layouts.

![Compact header layout properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_cmpctheader-layproperties.png)

## Selecting a Search Component that Collapses and Expands

![Collapsed search component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_search-collapsed.png)

When the search component is collapsed, you can’t select it directly. Click the search icon to expand it, then select it to see its property editor. Alternatively, select **Search** in the page structure panel to bring up its property editor. Selecting Search in the page structure panel means you can’t see any changes you’re making. You can’t see your changes because the search component isn’t visible on the page.

## Exporting a Custom Search Component

Imagine that you’re using a Lightning Bolt Solution to export a site with a pre-built theme. The theme uses the global search, peer-to-peer component, or a custom search component. Keep in mind that this solution doesn’t include the custom search component. The search component isn’t exported because the property value `commThemeSearch` isn’t included in the Lightning Bolt Solution.