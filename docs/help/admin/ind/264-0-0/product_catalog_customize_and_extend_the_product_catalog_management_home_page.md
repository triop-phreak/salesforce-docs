---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc1877e5202bbabc39a7538c1a8f73f8888e1e8d89b0613ca5fa4dcb123ccddd
title: Customize and Extend the Product Catalog Management Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_customize_and_extend_the_product_catalog_management_home_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_customize_and_extend_the_product_catalog_management_home_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc712aa97fb71e135c01698588abf0effcf7a520bbeca2207d5cb2cc0fdc41f0
description: Manage attributes, products, catalogs, and rules on the Product Catalog Management app’s home page. Your admin can use the Lightning App Builder to customize and extend the home page for your users.
products:
  - Revenue Cloud
release: "264"
---
# Customize and Extend the Product Catalog Management Home Page

Manage attributes, products, catalogs, and rules on the Product Catalog Management app’s home page. Your admin can use the Lightning App Builder to customize and extend the home page for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220799e62">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220799e62 ">To customize the Lightning App Builder Home page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220799e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management Home page, click **Setup**, and then click **Edit Page**.
    
    ![Edit page from the Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_edit_page.png)
2. In the Lightning App Builder, drag the Tabs standard component from the palette on the left, and drop it on the Lightning App Builder Canvas area in the middle.
    
    ![Drag the tile component on to the canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_drag_and_drop_tabs.png)
3. Add and customize tabs as necessary. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US).
    
    ![Drag and drop Tabs component to the Lightning App Builder Canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_drag_and_drop_tabs_updated.png)
4. Drag the Grid (2) component onto the customized tab. Customize the number of grid columns, their width, and padding in the right panel.
5. Drag the Object Quick Links (3) component onto the grid columns.
6. In the panel on the right, enter the title, description, and Object API name for the object whose tile will appear on the Home Page. Keep the tile title and description short so that an increased grid column count doesn't impact readability. To determine the object API name, follow these steps:
    1. In Lightning Experience, from Setup, open Object Manager, and search for the object that you want to add to the home page.
    2. Copy the API name for that object and paste it in the Lightning App Builder.
        
        ![API Names for Objects from the Object Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_API_name_for_Object.png)
7. In this example, the admin has added Account and Cases objects in the Grid columns.
    
    ![Account and Case objects have been added in the Grid columns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_object_quick_links.png)
8. Save your changes. 
    
    As a Salesforce Admin, check that the intended users have appropriate access (create, read, update, and delete) to the object that you’ve added to the custom tile.

To see the additional tab groups and any customizations you’ve made in your production home page, click Activate.

You can customize tabs such as Catalogs, Products, Attributes, and Rules in Product Catalog Management. You can also customize their grid components and object link components as necessary.

#### See Also

- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)