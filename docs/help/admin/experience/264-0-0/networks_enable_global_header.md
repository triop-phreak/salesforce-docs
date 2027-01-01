---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41029bfb18bd9eaf43be12118d672de5693da6dce0efab30519c3fba792a62c8
title: Enable the Global Header for Salesforce Tabs + Visualforce Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable_global_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable_global_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9745c51f3643e0ca497f7340a182a9c0e2b6514eb02cee7b6bab165d61fb504a
description: In Salesforce Tabs + Visualforce site and Salesforce Classic, the global header lets you switch between your sites and your Salesforce org.
products:
  - Experiences
release: "264"
---
# Enable the Global Header for Salesforce Tabs + Visualforce Sites

In Salesforce Tabs + Visualforce site and Salesforce Classic, the global header lets you switch between your sites and your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24200e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24200e70 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24200e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24200e70 ">To assign a permission set to a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24200e70 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Digital Experiences must be enabled in your Salesforce org to use the global header.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important The global header is visible only in Salesforce orgs using Salesforce Classic. Salesforce orgs using Lightning Experience can use the App Launcher to switch between the org and various experiences.

![Communities Global Header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/header_after_callout.jpg)

The View Global Header permission is disabled by default for all standard profiles. To view the global header, assign the View Global Header permission either by selecting it on standard profiles, creating custom profiles, or by creating a permission set. Create permission sets to easily assign this permission to specific people.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click **New** and create a permission set that includes the System Permission View Global Header.
3. Assign the permission set to the appropriate users.

Users with this permission set see the global header at the top of all pages. They can use the menu on the left to switch between their Salesforce Classic internal org and any experience they have access to.

The **Your Name** menu on the right side contains links to edit contact information and log out. Internal users can also access Salesforce Help and links to Setup and other tools depending on user permissions and enabled features.

In a Salesforce Tabs + Visualforce site, users with either the Manage Experiences or the Create and Set Up Experiences permission see a gear icon (![Community management gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_gear_16x16.png)) they can use to switch to Experience Workspaces or Experience Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Within Experience Workspaces or Experience Management, users see the global header and the Community Management menu, even if they don’t have the View Global Header permission. However, we recommend that you still assign the View Global Header permission so users can switch between your Salesforce Classic internal org and experiences.

![Community Management menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_global_header_comm_mgmt_menu1.png)

#### See Also

- [Switch Between Your Salesforce Org and Your Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_navigate.htm&release=264.0.0&type=5 "If you use Experience Builder sites and Lightning Experience, use the App Launcher to switch back and forth between your Salesforce org and your Experience Cloud sites associated with it. If you use Tabs + Visualforce sites and Salesforce Classic, use the global header. You can embed a site URL directly into buttons or links. You can also redirect a user to another site or to a specific page within another site.")
- [Enable the App Launcher in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_enable_app_launcher.htm&release=264.0.0&type=5 "Display the App Launcher in Experience Builder Sites to make it easy for members to move between their sites and their Salesforce org. This functionality is available in any site based an Experience Builder site template or Lightning Bolt solution.")