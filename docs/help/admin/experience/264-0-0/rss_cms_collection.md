---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 940dd20a83acc4fcd73863ed002b8952f2a700b0c6d3be1d2cfb86cbca8d0e76
title: CMS Collection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_cms_collection.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_cms_collection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 113b53f9fd3263336dfc1cbd55e55ecfb2e2eb2901f2fa91862010ead3d62adc
description: Add a CMS Collection to your Aura site using the CMS Collection component in Experience Builder. If you created a collection in your Content Management Workspace, you can customize the layout on your site page. If you don’t have a collection yet, you can still add the component as a placeholder on your page.
products:
  - Experiences
release: "264"
---
# CMS Collection

Add a CMS Collection to your Aura site using the CMS Collection component in Experience Builder. If you created a collection in your Content Management Workspace, you can customize the layout on your site page. If you don’t have a collection yet, you can still add the component as a placeholder on your page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87079e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="rss_cms_collection__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87079e82 ">To access an Experience Builder site’s Content Management workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87079e82 ">
              <ul>
                <li>Create and Set Up Experiences</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87079e82 ">To customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87079e82 ">
              <ul>
                <li>Create and Set Up Experiences OR assigned an experience admin, publisher, or
                  builder role in that site</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The CMS Collection component can be added to a page multiple times and can use collections created from CMS content or Salesforce CRM data. Collections are created in the [Content Management area of Experience Workspaces.](https://help.salesforce.com/s/articleView?id=experience.community_managed_content_collections.htm&release=264.0.0&type=5 "Collections help you organize and display multiple pieces of content from your Salesforce CMS workspace on your Aura site. View, create, and edit collections in the Collections tab in the Content Management tile of your Aura site’s workspace. Create collections manually or use conditions for collections that update automatically.") You can add the CMS Collection component to a page before you create your first collection. But until a collection is associated with the component, you can’t access the layout options.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Be careful when using the CMS Collections component to show products in a B2B Commerce store. The component doesn’t respect user entitlements. All users with access to a page where the component shows products see all products that are exposed through the component.
- When a CMS collection is configured, it's shown in a grid layout. Mobile devices only show a single column, even if you have more than one column configured.

1. In Experience Builder, click **Components**.
2. Drag the **CMS Collection** component onto the page.
3. In the component property panel, click **\+ Add Collection**.
4. Select the collection that you want to add from the list, and save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip The Type column indicates the source of a collection. For example, News is any collection composed of CMS News content. An object name such as Account or Product indicates a Salesforce CRM Collection.
5. In the component property panel, customize the collection layout and content layout as needed.
6. To control what information the component displays, select field mappings in the component property panel.
    
    Your changes are saved as you make selections, and they’re reflected in the preview.
    
    - If you have a CMS collection, map component fields to properties of the CMS content.
    - If you have a CRM collection, map component fields to object field names.
    
    To make the content accessible to site visitors who use screen readers, map the Headline field to a text element from your CMS content or CRM object. For example, for a CMS Collection, you can map to the content title. Or if you have a CRM collection for the Account object, map to the Account Name field.
    
    ![Field Mappings in component property panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_cms_singleitem_field_mappings.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")