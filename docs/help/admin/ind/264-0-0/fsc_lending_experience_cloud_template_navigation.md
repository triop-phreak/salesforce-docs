---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eafe3b262fcca7d4309fd7213aa1e3b6d428f86581044d6dafaf45d52af3aa11
title: Configure the Digital Origination for Lending Experience Cloud Navigation Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_template_navigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_template_navigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ea35ad8a5e8f1e61163fdf15ff5d028ae93b654a57dbc9fe25b59fe84486bf0
description: Use the Navigation Menu component to extend your site’s navigational path beyond navigational topics.
products:
  - Financial Services
release: "264"
---
# Configure the Digital Origination for Lending Experience Cloud Navigation Menu

Use the Navigation Menu component to extend your site’s navigational path beyond navigational topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151388e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151388e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151388e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151388e69 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151388e69 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151388e69 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151388e69 ">
              <p>OmniStudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The dynamic navigation menu header can only show 5 nested levels of subcategories.

Configure the header with Product Categories.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Select the site you created in the previous topic.
3. On the Workspaces screen, click **Builder**.
4. To configure the header with product categories, click **Home**.
    
    1. In the Multilevel Navigation menu, click **Edit Default Navigation**.
    2. Click **Add Menu Item** and select the details:
    
    - Type: **Data Source**
    - Data Source: **Product Catalog**
    - Product Catalogs: List of catalogs you created in the system.
    - To make this menu item available to everyone, select **Publicly Available**.
    
    1. (Optional) Click **+Add Menu Item** to add more menu items.
    2. Click **Save Menu**.
        
        Your Experience Cloud site navigation menu shows product categories and subcategories you configured.

#### See Also

- [_Salesforce Help_: Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US)