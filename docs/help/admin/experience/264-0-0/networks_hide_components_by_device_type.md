---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f77d2a3d49a848d5fed906bc33617f3566d8fb5799a28d52ca624f47f11c0fe
title: Show or Hide Components on Mobile, Tablet, or Desktop for Enhanced LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_hide_components_by_device_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_hide_components_by_device_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc8a9c83b9f1904c5dada2dfaa5265ca66c0d9736820e24e21b459f42be9429d
description: Improve the readability of your site by hiding unnecessary components. In enhanced LWR sites, site builders can customize which components are shown or hidden for each device type—mobile, tablet, or desktop. Components are shown by default.
products:
  - Experiences
release: "264"
---
# Show or Hide Components on Mobile, Tablet, or Desktop for Enhanced LWR Sites

Improve the readability of your site by hiding unnecessary components. In enhanced LWR sites, site builders can customize which components are shown or hidden for each device type—mobile, tablet, or desktop. Components are shown by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23837e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23837e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23837e79 ">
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

1. In Experience Builder, click **View Mode** in the top navigation bar.
    
    ![View Mode menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/ec_builder_view_mode.png)
2. Select the view to customize.
3. On the canvas, select the component. The component property panel opens for the selected view mode.
4. Click the **Visibility** tab.
5. Turn on **Show Component** to show or edit it. Turn it off to hide the component.
    
    Your selection applies only to the selected view mode. It doesn’t affect the other view modes.
6. Repeat these steps for all components that you want to customize and for each applicable view mode.
7. To make sure the components are shown or hidden as expected, preview your site.
8. Click **Publish**.

When you click a component in the Page Structure panel, Experience Builder scrolls the canvas to show the component and open its property panel. When you click a component on the canvas, Experience Builder scrolls the Page Structure panel to show the selected component there.

To locate hidden components in the Page Structure panel, from the Show dropdown list, select **Hidden Components**. You can unhide a component directly from the panel by clicking the eye icon beside the component’s name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Hidden Components option in the Show dropdown list and the eye icon apply to components hidden via the Show Component toggle on the component property panel. These indicators don’t apply to components hidden via expression-based visibility settings.

![Page Structure panel with hidden icon highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/page-structure-hidden-icon.png)

When you hide a component, the canvas shows an overlay of the component and identifies it as hidden.

![Canvas with hidden indicator highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/canvas_hidden_comp_indicator.png)

You can also hide components with expression-based visibility settings.

#### See Also

- [Expression-Based Visibility in Enhanced LWR Sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_expression_based_visibility.htm&release=264.0.0&type=5 "With Expression-Based Visibility, you can create a set of rules that dictate when and to whom your components in your enhanced LWR sites appear. Choose visibility settings based on User and Product object fields such as location, language, buyer groups, and more. Creating visibility conditions based on expressions improves the agility of your site.")