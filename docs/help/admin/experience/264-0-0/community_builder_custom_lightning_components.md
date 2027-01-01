---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05892de6988d743353fd80fe0d66f74d1930fab3edf1624826d040e7525cf92
title: Custom Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_custom_lightning_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_custom_lightning_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8733436e0ce047fcb913bfd2e909c1826e48fc59aab83cf3eb670e4f2413359
description: Build your own custom Lightning components to use in Experience Builder sites.
products:
  - Experiences
release: "264"
---
# Custom Lightning Components

Build your own custom Lightning components to use in Experience Builder sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11606e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11606e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11606e70 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note As of API version 45.0, you can build Lightning components using two programming models: Lightning Web Components, and the original model, Aura Components.

To develop custom Aura components for your Experience Builder site, see [Experience Cloud Developer Guide: Configure Drag-and-Drop Components for Experience Builder](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/components_config_for_builder.htm).

To develop custom Lightning web components for your Experience Builder site, see [Lightning Web Components Developer Guide: Configure a Component for Experience Builder](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_config_for_community_builder). You can’t incorporate Lightning web components with the 2 column, 2:1 ratio, split-sidebar fixed page layout that’s available in Experience Builder. Use a flexible layout to create a page or page variation in Experience Builder that’s arranged the same way.

Custom Lightning components configured for Experience Builder sites behave just like standard template components. Drag the component to the page canvas. To edit its properties, select the component on the page canvas, and then enter changes in the floating component property editor.

Custom components appear in the Components panel along with your template’s components.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

A custom component added to the page canvas, with properties open in the property editor:

![Custom Lightning Component open in the page canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_custom_lightning_comp.png)

#### See Also

- [Create a Flexible Layout](https://help.salesforce.com/s/articleView?id=experience.community_builder_flexible_layout.htm&release=264.0.0&type=5 "Build highly customized pages using flexible layouts. Create and resize columns within each section, then add and stack sections to build out the page. Bring it all to life with background images and color.")
- [Change the Content Layout in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_change_layout.htm&release=264.0.0&type=5 "Quickly change the look of your Experience Builder site pages by switching to a different content layout. You can even create your own custom content layout components in the Developer Console and import them to use in your site.")