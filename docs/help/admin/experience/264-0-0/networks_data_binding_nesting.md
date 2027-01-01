---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dde1b67d5939cced5191e1bb1413b92e44b19e121e0a9d365f8434ca3cce4f9d
title: Nest Content Components in Your LWR Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_data_binding_nesting.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_data_binding_nesting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c17e97eb12b8e805d4e57c86ae522a8460fc85132fef6a7a2bc31ead61c4da
description: Nest content components within layout components on your LWR site to showcase more content from your Salesforce CMS. Create eye-catching content displays by nesting components that use data binding.
products:
  - Experiences
release: "264"
---
# Nest Content Components in Your LWR Site

Nest content components within layout components on your LWR site to showcase more content from your Salesforce CMS. Create eye-catching content displays by nesting components that use data binding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26745e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26745e79 ">To customize an LWR site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26745e79 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, navigate to a page that’s already populated with a layout component such as Banner or Tile.
    
    ![Experience Builder page containing a Banner component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_builder_nesting_banner.png)
2. To nest components, drag any content component, such as Image or Rich Content Editor, into the content region of the layout component (1).
3. In the component property panel for the nested component click **Select Content**. Or if you added an Image, click **Select Image from CMS** (2).
    
    ![Add an image from CMS to a nested component in a Banner component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_builder_nesting_banner_image.png)
4. Select the content to add from the list of published CMS content items, and save your changes.
5. Click the component fields and map them to elements of your CMS content. Adjust settings as needed.

See data binding in action in the [Did You Know Series (English Only)](https://salesforce.vidyard.com/watch/SUwcxSKrE2tNUXeBqtNWFG).

#### See Also

- [Add an Image from Salesforce CMS to Your LWR Site](https://help.salesforce.com/s/articleView?id=experience.networks_data_binding_images.htm&release=264.0.0&type=5 "Add an image from Salesforce CMS to your site page or add to a component that's populated with CMS content.")