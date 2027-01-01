---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 443f6927fcbcf92313d6b2b3b06cd25022b8eb9bb34e955952bbdcf23fceb9d5
title: Verify the Facets on the Product Discovery Product List Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_verify_the_facets_on_the_product_discovery_product_list_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_verify_the_facets_on_the_product_discovery_product_list_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23e9cb8c7a6d88e90fd091b97e024e9fe62d5bbf27267bc7c8ce59dab7fc0296
description: Now that we have set up filterable fields and attributes, let's check the facets on the product discovery product list page. We want to see how the search experience has changed with the facets configured.
products:
  - Revenue Cloud
release: "264"
---
# Verify the Facets on the Product Discovery Product List Page

Now that we have set up filterable fields and attributes, let's check the facets on the product discovery product list page. We want to see how the search experience has changed with the facets configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97100e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97100e64 ">To build and rebuild indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97100e64 ">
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

1. Create a new quote or open an existing quote. For this example, let us open an existing quote.
2. Click on **Browse Catalog**.
3. On the Product Discovery List page, search for a Compound in the global search bar.
    
    The search results show all three products with the term compound in the product name.
4. Select the filter Gel Quantity.
    
    Only products matching Gel Quantity are shown.