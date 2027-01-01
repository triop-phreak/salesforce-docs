---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5db5daa674ac78a080aa7b11056cc58a3f98b2eab2546038eef8d042125009aa
title: Customize Product Discovery in Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_customize_products_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_customize_products_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c47c55e8308fef2d5a772cd601960dfc78be1bb504de7382e41bc3fa2d34fe21
description: Add product discovery components to supported pages and customize them to show only the information and options that your users need. For example, customize the Product List component to show additional fields that your users are interested in.
products:
  - Revenue Cloud
release: "264"
---
# Customize Product Discovery in Lightning App Builder

Add product discovery components to supported pages and customize them to show only the information and options that your users need. For example, customize the Product List component to show additional fields that your users are interested in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112021e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112021e62 ">To add and customize components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112021e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you customize pages on Salesforce Lightning Service Console, you can add components to only the supported pages.

- The Product List component is supported only on catalog pages.
- The Product Details, Product Bundle Details, and Product Attribute Details are supported only on product pages.

When you customize Experience Cloud sites, make sure that you create sites by using one of these templates.

- Build Your Own (Aura)
- Customer Service
- Customer Account Service

1. Open the page editor.
    - If you’re using the Salesforce Lightning Service Console, open the supported page, and then from Setup, click **Edit Page** to open the Lightning App Builder.
    - If you’re using Experience Cloud sites, open Experience Builder and select the page that you want to add the component to. See [Find Your Way Around Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_ui.htm&type=5&language=en_US).
2. From the Components panel, drag the component onto the page.
3. If you’re using Experience Builder, enter the record ID, if necessary.
    
    The Record Id field is populated with {!recordId} by default.
    
    - If you add a component to a supported page and want the Record Id value to be automatically populated at run time based on the user-selected catalog, retain {!recordId} as the value.
    - If you add the component to any other page, enter the unique ID of a catalog in the Record Id field. See [Locate the Unique ID of a Record in Salesforce](https://help.salesforce.com/s/articleView?id=000385008&type=1&language=en_US).
4. To view the properties pane, click the component.
5. Specify the values for the properties.
6. Save your changes.

#### See Also

- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US)
- [Product Discovery Component Properties](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery_component_properties.htm&release=264.0.0&type=5 "Use the Product Discovery component properties to show only the information and options that your users need.")