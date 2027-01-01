---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba51415575efc65c93fa68c5ba61c4d1156483d9183e6cda741d3c9a8282584
title: Bind Data to CMS Content Pages in Your LWR Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_data_binding_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_data_binding_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaa43d5fe70b13e7fbe6e32b5934868b2f4febe449dffcb4ac61e04252a8038a
description: Data-bound components used on CMS content pages automatically populate with content saved in Salesforce CMS. Map fields in the component property panel to fields in CMS content.
products:
  - Experiences
release: "264"
---
# Bind Data to CMS Content Pages in Your LWR Site

Data-bound components used on CMS content pages automatically populate with content saved in Salesforce CMS. Map fields in the component property panel to fields in CMS content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44651e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44651e79 ">To customize an LWR site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44651e79 ">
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

1. In Experience Builder, navigate to a CMS content page such as News Detail or Document Detail and click **Components**.
2. Drag a component that supports data binding onto the page. In the component property panel, you already have content that’s inherited from the content pages.
    
    ![Banner component with inherited CMS content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_builder_banner_inherited_cms_content.png)
3. Click the component fields and map them to elements of your inherited CMS content in the component property panel. You can bind data from any field on the detail page, including custom fields. The content then populates automatically in the component.
    
    ![Map data binding component fields to elements of inherited CMS content on a CMS content page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lwr_builder_cms_content_page_mapping.png)
    
    To use a component on a detail page without binding content, click the chain link icon next to the data source to unlock the content. Add your own content or paste in a valid URL in the field instead to link to static content.
4. Continue customizing how the content appears on the CMS content page in the component property panel.

See data binding in CRM records in action in the [Did You Know Series (English Only)](https://salesforce.vidyard.com/watch/SUwcxSKrE2tNUXeBqtNWFG).