---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aca80dabea570d123368935520a375d90136948338ade62098727d8c272f3e8
title: Add a Salesforce CRM Collection to Your Aura Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_aura_crm_collection_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_aura_crm_collection_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7855cf369716d94117e24cb5476cb1dfb6b56dcbe225d02a28df074c19d04cd
description: To create an attractive and engaging display of CRM object data, add a CRM collection to your Aura site. Create and customize the data layout and record list views by using the CMS Collection component in Experience Builder. If you haven’t created a CRM collection but you want to display object data on your site, you can still add the CMS Collection component as a placeholder.
products:
  - Experiences
release: "264"
---
# Add a Salesforce CRM Collection to Your Aura Site

To create an attractive and engaging display of CRM object data, add a CRM collection to your Aura site. Create and customize the data layout and record list views by using the CMS Collection component in Experience Builder. If you haven’t created a CRM collection but you want to display object data on your site, you can still add the CMS Collection component as a placeholder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92984e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="networks_aura_crm_collection_component__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92984e79 ">To access an Experience Builder site’s Content Management workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92984e79 ">
              <ul>
                <li>Create and Set Up Experiences</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92984e79 ">To customize an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92984e79 ">
              <ul>
                <li>Create and Set Up Experiences OR assigned an experience admin, publisher, or builder
                  role in that site</li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, click **Components**.
2. Drag the **CMS Collection** component onto the page.
3. In the component property panel, click **\+ Add Collection**.
4. Select the CRM collection that you want to add from the list, and save your change.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip The Type column indicates the source of a collection. For example, Account is any collection composed of Account data. A content type such as News or Image indicates a CMS Collection.
5. In the component property panel, customize the collection layout and content layout as needed.

#### See Also

- [CMS Collection](https://help.salesforce.com/s/articleView?id=experience.rss_cms_collection.htm&release=264.0.0&type=5 "Add a CMS Collection to your Aura site using the CMS Collection component in Experience Builder. If you created a collection in your Content Management Workspace, you can customize the layout on your site page. If you don’t have a collection yet, you can still add the component as a placeholder on your page.")