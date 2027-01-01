---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f506a639d580936e433f202cca0770a8c15dee6814c31a638b02955dd901299a
title: Configure Filterable Fields & Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_filterable_fields_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_filterable_fields_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 234c9fbaf78e076dbba799ff2f0fddb7c7e08be41e60a5508d55fb6f6a499c75
description: Specify the fields and attributes that your sales reps can use as filters on the product discovery product list page. By configuring filterable fields and attributes, you help sales reps quickly narrow down search results to find the products they need.
products:
  - Revenue Cloud
release: "264"
---
# Configure Filterable Fields & Attributes

Specify the fields and attributes that your sales reps can use as filters on the product discovery product list page. By configuring filterable fields and attributes, you help sales reps quickly narrow down search results to find the products they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97771e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97771e62 ">To build and rebuild indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97771e62 ">
              <p>
                <span>Manage Product Index and Search</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">
                <span>View Product Catalog</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Let us explore faceted search by taking an example. The following products and attributes are identified as filterable.

Sun Compound: Powder Weight

Zon Compound: Powder Weight and Gel Quantity

Kyocea Compound Premium: Powder Weight and Gel Quantity

1. From the Product Catalog Management app’s home page, click **Index and Search Configuration**.
2. Click **Manage Fields & Attributes** tab.
3. Click **Edit**.
4. Select Gel quantity and Powder Widget attributes as **Filterable**.
    
    You can select a combined total of up to 87 searchable and filterable fields and attributes. There is no specific limit for each type, provided the combined total doesn't exceed 87.
5. Click **Next**.
6. Select the fields and adjust the filter order using the respective arrows. Use the left and right arrows to select or deselect fields. Use the up and down arrows to adjust the filter order. The order that you select is the order in which the facets are displayed on the product discovery product list page.
7. Save your changes.
    
    You must rebuild the index after you set up, update, or delete the field browse options.
8. Click **Indexes** tab and click **Rebuild Index**.
9. Select **Full Index Rebuild** and click **Rebuild**.
10. Enable **Use Indexed Data for Product Listing and Search**.
    
    1. From Setup, in the Quick Find box, enter Product Discovery Settings and select it.
    
    1. Enable **Use Indexed Data For Product Listing and Search**.