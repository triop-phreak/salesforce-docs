---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175657bf8fe4470584986b0167b8bd4b983e67c06af1680296457b402cd1352b
title: CMS Single Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_cms_singleitem.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_cms_singleitem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3520b9191b761a34a163da1641a4ea5abfdabc4e146a1d90befc2266b96787d7
description: Add a single item of Salesforce CMS content such as a corporate statement, article, or image to your Aura site using the CMS Single Item component. You can add any content type, including News, Image, or Document, as a single item to a page.
products:
  - Experiences
release: "264"
---
# CMS Single Item

Add a single item of Salesforce CMS content such as a corporate statement, article, or image to your Aura site using the CMS Single Item component. You can add any content type, including News, Image, or Document, as a single item to a page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29403e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="rss_cms_singleitem__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29403e82 ">To create, customize, or publish an Experience Builder
              site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29403e82 ">Create and Set Up Experiences AND View Setup and
              Configuration</td>

          </tr>
        </tbody>
      </table>

Before using the CMS Single Item component, create content in Salesforce CMS. You can add the component to your site without a content source, but you can’t configure it until you link it to content.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note You can only add published content created in the Digital Experiences app. If you have a published piece of content and a draft version of the content, the latest published version is what’s available to select.

1. In Experience Builder, click **Components**.
2. Drag the **CMS Single Item** component onto the page.
3. In the component property panel, click **Add Content**.
4. Select the content that you want to add from the list of published CMS content items, and save your change.
5. In the component property panel, customize the content layout, such as font size, image position, overlays, and more.
6. To control what information the component displays, select field mappings in the component property panel. Map component fields to properties of the Salesforce CMS content.
    
    Your changes are saved as you make selections, and they’re reflected in the preview.
    
    For example, map the Headline to the content title, and map the Subheading to the content body. Setting field mappings also makes your content more accessible to site visitors who use screen readers.
    
    ![Field Mappings in component property panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_cms_singleitem_field_mappings.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note When you publish or unpublish content that is bound to a CMS Single Item, your guest users can experience up to an hour delay before they see the updated content in your site. Authenticated users can experience up to a five-minute delay.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")