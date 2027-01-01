---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b75ba67318569a952326b2772f64a6fc83ccec0cb08d97a6ff2c1f18710bdff
title: Create a Document Generator Page with Omniscript in a Digital Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_create_docgen_page_in_de_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_create_docgen_page_in_de_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae7928abf6e376b602ef22ef697b8742e589dea8d5d40875326899d885e069a1
description: Create and publish a new page in your Digital Experience site to host an Omniscript for document generation. ADE dd the page to the navigation menu to give external users a quick, centralized way to access and generate documents.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Document Generator Page with Omniscript in a Digital Experience Site

Create and publish a new page in your Digital Experience site to host an Omniscript for document generation. ADE dd the page to the navigation menu to give external users a quick, centralized way to access and generate documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16472e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16472e73 ">To create a page in the Digital Experience site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16472e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences and select **Digital Experiences**.
2. Under All Sites, click the **Builder** link for CLMPartnerCommunitySite.
3. Create a page.
    1. In Experience Builder, click the **Pages** dropdown, and click **\+ New Page**.
    2. Select **Standard Page** and click **Next**.
    3. Select a layout and click **Next**.
        
        For example, choose the 1 full-width column layout.
    4. Enter a name in the **Name** field.
        
        For example, Document Generator. If the API Name shows an error, manually change it to documentgenerator.
    5. Click **Create**.
4. Add the Omniscript component.
    1. Click the **Components** icon.
    2. Search for **Omniscript**.
    3. Drag the Omniscript component into the content area.
    4. In the properties panel, set Type to **docGenerationSample** and Sub Type to **CoreSingleDocLWC**.
    5. Close the properties panel.
5. Publish the site.
    
    1. Click **Publish** in the top right corner of the Experience Builder.
    2. In the confirmation dialog, click **Publish** again.
    
    The site publishes and the page is available.
6. Add the page to the navigation menu.
    1. In the Navigation menu, click **Edit Default Navigation**.
    2. Click **\+ Add Menu Item**.
    3. For Name, enter **Document Generator**.
    4. For Type, select **External URL**.
    5. For URL, enter your site’s base URL followed by /{api name}.
        
        For example: https://yourdomain.com/CLMPartnerCommunitySite/s/documentgenerator
    6. Click **Save Menu**.
7. Publish the site again.
    
    1. Click **Publish** in the top right corner of the Experience Builder.
    2. In the confirmation dialog, click **Publish**.
    
    The navigation menu updates and is live.
8. Verify the menu item.
    
    1. Open your Salesforce site.
    2. Click **Document Generator** in the navigation bar.
    
    The page loads with the Omniscript, ready for document generation.