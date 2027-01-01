---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 436de38f2ce5a2b863db00dbb4cc05561b3516c8c28f347f6172a8f2627c27da
title: Use a Grid Component to Show Enhanced CMS Collections and List Views in LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231507c9a03991df3a07dcbf9c65a229725d872490e29935b8d16c89622186e0
description: The Grid component dynamically populates with data that’s saved in enhanced CMS collections and record list views. After you pick a data source, you add a content component within the grid to show the content that you want. The component provides data binding and pagination logic.
products:
  - Experiences
release: "264"
---
# Use a Grid Component to Show Enhanced CMS Collections and List Views in LWR Sites

The Grid component dynamically populates with data that’s saved in enhanced CMS collections and record list views. After you pick a data source, you add a content component within the grid to show the content that you want. The component provides data binding and pagination logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You must have at least one active community license in your org to use this feature.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52077e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52077e75 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52077e75 ">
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

Before you can add a collection from an enhanced CMS workspace to your site, add the site as a channel to the workspace. Then make sure that the collection is published in the CMS workspace.

1. In Experience Builder, click **Components**.
2. Drag the Grid component onto the page. You can add the component to any standard or object page.
3. Select a data source: a CMS collection or record list view.
4. Set the layout and design options for the content.
5. From the components panel, drag in a content component to show the content. Commonly used components include Text Block, Tile, and Image.
6. Map the fields for the content that you want to display. For example, you can map the Text Block in a Tile component to a blog title, image, or similar content.

![Site showing a grid components with different products populating the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/product_grid.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Enhanced CMS collections can be added only to enhanced LWR sites.
- Grids backed by CRM record list views show a maximum of 2,000 records.
- When you use record list as your data source, the only fields you can bind to are fields that have been selected in the list view. For example, if you want to show the All Accounts list view, and the list view shows five fields in your internal org, only those five fields are shown as options for data binding.

#### See Also

- [Collections In Enhanced CMS Workspaces](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_collections.htm&type=5&language=en_US)