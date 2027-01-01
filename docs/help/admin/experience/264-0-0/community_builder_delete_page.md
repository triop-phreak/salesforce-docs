---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0a1f22deef1ba4964209b2d30fe64194120d9bb55b77bc16dac0516dddbb1e2
title: Delete a Page in Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_delete_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_delete_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c3b7a6893366b814b002241d1fd067639c69df7ec370f08282cd25752bc0d3c
description: Remove a site page or page variation that you no longer need by deleting it from the Page Action menu.
products:
  - Experiences
release: "264"
---
# Delete a Page in Experience Builder

Remove a site page or page variation that you no longer need by deleting it from the Page Action menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59987e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59987e73 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59987e73 ">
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

Before you delete a page from your site, review [Considerations for Page Hierarchy and URL Conflicts in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_management_considerations.htm&release=264.0.0&type=5 "When you create and organize pages in your Experience Builder site, some pages behave differently than others. Keep these page management considerations in mind when you use the Page Action menu."). Keep in mind that you can’t delete:

- The default pages and objects that come with the template
- A page’s default page variation
- A parent page without deleting its subpages
- A custom object page without deleting its related object pages (detail, list, and related list)

To delete a page or page variation:

1. In Experience Builder, open the Pages menu.
2. To access the Page Actions menu, click ![Open Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_page_properties_ellipsis.png).
3. To delete a page, click **Delete Page**.
    
    Deleting a page also deletes the subpages nested under it. For example, when you delete Parent Page, Child Page and Grandchild Page are also deleted:
    
    ![Delete parent page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_delete_parent_page.png)
    
    To delete a subpage page in the page hierarchy, click ![Open Page Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_page_properties_ellipsis.png) next to the specific page you want to delete.
4. To delete page variations (if available), open the Page Actions menu and click **Page Settings**.
5. Open the Page Variations tab.
6. Click the dropdown next to the page variation that you want to delete, then click **Delete**.