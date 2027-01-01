---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1574b207e59226d4c04d27763aa7a96e8b444dd2861e564125b7185d80b8fb5
title: Show Record Lists in Your Aura or LWR Site Using Navigation Menus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_designer_create_record_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_designer_create_record_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f55b1b893adbc75dbe8ca5c0f995dade1ad7e06ed2da2355d337ca0cea0fd51
description: Create record list views for objects such as accounts, cases, contacts, and custom objects, and link to them from your site’s Navigation Menu or Tile Menu components.
products:
  - Experiences
release: "264"
---
# Show Record Lists in Your Aura or LWR Site Using Navigation Menus

Create record list views for objects such as accounts, cases, contacts, and custom objects, and link to them from your site’s Navigation Menu or Tile Menu components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39936e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39936e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39936e79 ">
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

1. In Experience Builder, add a Tile Menu or Navigation Menu component to the appropriate site page.
    
    Alternatively, if you’re using the Customer Service, Partner Central, or Customer Account Portal Templates, you can click the default Navigation Menu component, which is in the page header.
2. Go to **Settings** | **Navigation**. Or in the property panel, click **Edit Default Navigation**.
3. Click **Add Menu Item** (1).
4. Give your new menu item a name, and from the Type dropdown, select **Salesforce Object**. Then select the Object Type and your desired List View (2).
5. If you want guest users to access your new record list view page, enable **Publicly available** (3).
    
    ![Create a navigation menu item for a Salesforce Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/exp_builder_nav_menu_recordlist_page.png)
6. Save your changes.

If your site is active, users see the changes to your navigation menu immediately. Under the hood, your data is retrieved from Salesforce and displayed using the generic record list page. The generic Record List page provides the default list view layout for objects without a predefined or custom list view page assigned. For example, if you create a navigation menu item for another Salesforce object, it uses this same generic page. If you modify the record list page, be sure to account for all the affected objects that rely on the page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important The Help Center and LWR templates don’t include generic record pages, so you also must create the corresponding object pages. If you don’t create the object pages, your end users don’t see anything when they click the menu item.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example A list view page for a custom object called Featured Products.

![List view page in the Customer Service template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_templates_record_list_view.png)

- Users can access only records they have access to via licenses, profiles, permissions, and sharing rules, same as in Salesforce. Users with the "Create" permission for the object can create records from the list view page. The ability to create records from this page isn’t supported on mobile devices.
- When users click a record on this page, the record details are displayed using the layout from the generic Record Detail page. If you create a custom record detail page and assign it to the object, we use that page instead.
- When creating record list views in Experience Cloud sites using Experience Builder, picking a default list view value other than Default overrides the user’s pinned list. If you want users to access their own pinned lists, leave the list view as Default. Otherwise, users see whatever list view was set as the default, even if they have a pinned list.

#### See Also

- [Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&release=264.0.0&type=5 "The Navigation Menu component extends your site’s navigation beyond navigational topics. Navigation menu items can include Salesforce objects, topics, pages in your site, URLs to external sites, and menu labels. Menu labels are parent headings under which you can nest other menu items. You can also enable the App Launcher to make it easy for members to switch between their sites and their Salesforce org.")
- [Record List](https://help.salesforce.com/s/articleView?id=experience.rss_record_list_view.htm&release=264.0.0&type=5 "The Record List component shows a list of records on the Record List page. Users can view records, switch between record list views, and create records directly from the list view. If a user has no access to a particular list view, they see the Recently Used list view instead.")
- [Tile Menu](https://help.salesforce.com/s/articleView?id=experience.rss_tile_menu.htm&release=264.0.0&type=5 "Use the Tile Menu Lightning Web component in Experience Builder to add an intuitive and visually stunning navigation experience to your site.")