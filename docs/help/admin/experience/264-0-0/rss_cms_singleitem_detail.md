---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a16e04316a3f38f619abf37bff30a6150f3870f36af7207b63bf285371dfd1ab
title: CMS Single Item (Detail)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_cms_singleitem_detail.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_cms_singleitem_detail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df71bb964fda244ee2701c465f587354b39d1413484f7dcb08fd33b59d0501a2
description: "Add the CMS Single Item (Detail) component to a CMS Content page to configure the page and let users see your content in full. Use this component to customize the content and layout of detail pages for all CMS content types: News, Image, and Document."
products:
  - Experiences
release: "264"
---
# CMS Single Item (Detail)

Add the CMS Single Item (Detail) component to a CMS Content page to configure the page and let users see your content in full. Use this component to customize the content and layout of detail pages for all CMS content types: News, Image, and Document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50975e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="rss_cms_singleitem_detail__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50975e82 ">To create, customize, or publish an Experience Builder
              site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50975e82 ">Create and Set Up Experiences AND View Setup and
              Configuration</td>

          </tr>
        </tbody>
      </table>

You can only add the CMS Single Item (Detail) to a CMS content detail page in Experience Builder. There’s only one detail page for each content type in Salesforce CMS.

1. In Experience Builder, navigate to a detail page, and then click **Components**.
2. Drag the **CMS Single Item (Detail)** component onto the page.
3. In the component property panel, determine the content layout (1), map fields to fields in the CMS content (2), and customize the layout of images and headers (3).
    
    ![Component property editor for CMS Single Item (Detail) component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/rss_cms_singleitemdetail_propertypanel.png)
    
    Show content fields in a default order, or group them into sections for a more precise layout. To fully customize the appearance of your CMS content detail page, continue adjusting the fields in the component property panel.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")