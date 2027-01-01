---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 450a0abad92193495abe4fa3b7662b6bcfda899d433929fad97a3f30f715d75d
title: Assign an Audience to a Component Variation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_personalize_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_personalize_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69a293124727fafe5e3f7131e1c8739e99971673875b4cec2ef44af7a329c400
description: Use audiences to vary the content that users see within the CMS Collection, Navigation Menu, or Tile Menu components. For example, show one navigation menu to your site members and a more abbreviated navigation menu to guest users. Or show different CMS content to internal employees and external partners.
products:
  - Experiences
release: "264"
---
# Assign an Audience to a Component Variation

Use audiences to vary the content that users see within the CMS Collection, Navigation Menu, or Tile Menu components. For example, show one navigation menu to your site members and a more abbreviated navigation menu to guest users. Or show different CMS content to internal employees and external partners.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61346e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61346e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61346e79 ">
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

When you assign an audience to a [CMS Collection component variation](https://help.salesforce.com/s/articleView?id=experience.networks_personalize_components.htm&release=264.0.0&type=5), you can determine which CMS content that audience sees within the component. When you assign an audience to a [Navigation Menu or Tile Menu component variation](https://help.salesforce.com/s/articleView?id=experience.networks_personalize_components.htm&release=264.0.0&type=5), you can determine which items appear in the navigation menu for that audience.

You can assign only one audience to each component variation. To prioritize audiences for component variations, see [Prioritize Audiences in Aura Sites](https://help.salesforce.com/s/articleView?id=experience.networks_audiences_prioritize_audiences.htm&release=264.0.0&type=5 "When site visitors meet the criteria for more than one audience, you can prioritize which page variation, branding set, navigation menu, or CMS collection they see. To prioritize audiences, at least two audiences must be assigned to the page variation, branding set, or component variation.").

## Assign an Audience to a CMS Collection

1. In Experience Builder, click the CMS Collection component that you want to work with.
2. In the component’s properties panel:
    - If no CMS collection has been added to the component, click **Add Collection**, select a collection, and click **Personalize**.
    - If a CMS collection has been added to the component, click **Personalize**.
3. In the first Assign audiences window:
    - If no collection has an assigned audience, click in the CMS Collection field, and select a collection from the menu.
        
        ![First Assign audiences window, showing CMS Collection field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/audiences_cms_collection_add.png)
    - If an audience is already assigned to at least one collection, click **Add Assignment**, click in the CMS Collection field, and select another collection from the menu.
        
        ![First Assign audiences window, showing Add Assignment button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/audiences_cms_collection_add_assignment.png)
4. Click **Select audience** for the collection.
    
    ![First Assign audiences window, showing Select audience button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/audiences_cms_collection_select_audience.png)
5. In the second Assign Audience window:
    - To create an audience, click **New Audience**. Name the audience, set the criteria to define it, select the conditions when the audience matches, and click **Save & Assign**.
    - To assign an existing audience, select the audience, click **Assign**, and click **Done**.
6. To assign an audience to another CMS collection, click **Add Assignment**, and follow steps 3–5. Otherwise, click **Done**.
7. To make these changes visible to your site visitors, publish the site.

## Assign an Audience to a Navigation Menu or Tile Menu

1. In Experience Builder, click the Navigation Menu or Tile Menu component that you want to work with.
2. In the component’s properties panel:
    
    - If no default menu has been selected in the Default Menu field, select one. Then click **Personalize**.
    - If a default menu has been selected, click **Personalize**.
    
    ![Property editor panel for the Navigation Menu component showing the Personalize button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_nav_menu_property_panel.png)
3. In the first Assign audiences window:
    - If no navigation menu has an assigned audience, click in the Menu field, and select a navigation menu.
    - If at least one navigation menu has an assigned audience, click **Add Assignment**, click in the Menu field, and select another menu.
4. Click **Select audience** for the menu.
5. In the second Assign Audience window:
    - To create an audience, click **New Audience**. Name the audience, set the criteria to define it, select the conditions when the audience matches, and click **Save & Assign**.
    - To assign an existing audience, select the audience, click **Assign**, and click **Done**.
        
        ![Assign Audience window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_audience_assign_audience.png)
6. To assign an audience to another menu variation, click **Add Assignment**, and follow steps 3–5. Otherwise, click **Done**.
7. To make these changes visible to your site visitors, publish the site.

#### See Also

- [Considerations for Audience Targeting in Aura Sites](https://help.salesforce.com/s/articleView?id=experience.networks_audience_use_considerations.htm&release=264.0.0&type=5 "Audiences are a great help when you want to target specific user segments with relevant site content. As you work with audiences, there are some things to consider.")
- [Criteria Types and Conditions for Audience Creation](https://help.salesforce.com/s/articleView?id=experience.networks_audience_crm.htm&release=264.0.0&type=5 "You can use several types of criteria to define an audience and determine the conditions under which the criteria apply.")
- [Create an Audience for an Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_visibilty_manage.htm&release=264.0.0&type=5 "You define an audience by selecting criteria and the conditions under which the criteria apply. After you create an audience, you can assign it to a page variation, branding set, or component. You also can assign an audience to a component variation to personalize the content that different user segments see in the CMS Collection, Navigation Menu, and Tile Menu components.")
- [Assign an Audience to a Component](https://help.salesforce.com/s/articleView?id=experience.networks_audience_component.htm&release=264.0.0&type=5 "When you assign an audience to a page component, all users see the same page, but the components that are visible on the page differ among user segments. For example, you have a page that’s visible to site members and guest users, and you want your members to be able to post questions and comments. You can add the Feed Publisher component to the page and assign this component to an audience for site members only. Your members can see the component, and guest users can’t.")
- [Prioritize Audiences in Aura Sites](https://help.salesforce.com/s/articleView?id=experience.networks_audiences_prioritize_audiences.htm&release=264.0.0&type=5 "When site visitors meet the criteria for more than one audience, you can prioritize which page variation, branding set, navigation menu, or CMS collection they see. To prioritize audiences, at least two audiences must be assigned to the page variation, branding set, or component variation.")