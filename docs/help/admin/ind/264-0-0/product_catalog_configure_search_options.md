---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ba56d1e901ebceeffa979302a0ea28249c7e328c19214ecb19a6280b6d3d559
title: Configure Searchable Fields & Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_search_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4fafd1e4bcbe1e2135ccc2068de88797907f4045c1055230136f452642d0ec3
description: Specify the indexed fields and attributes you want to be searchable by sales reps and customers to find relevant products.
products:
  - Revenue Cloud
release: "264"
---
# Configure Searchable Fields & Attributes

Specify the indexed fields and attributes you want to be searchable by sales reps and customers to find relevant products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87644e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87644e62 ">To build and rebuild indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87644e62 ">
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

1. From the Product Catalog Management app’s home page, click **Index and Search Configuration**.
2. Click **Manage Fields & Attributes** tab.
3. Click **Edit**.
4. To enable users search for products by a specific field, choose the **Searchable** option next to that field.
5. Select the required fields in the **Filterable** column.
6. Only Picklist and Boolean fields can be filterable.
7. Click **Next**.
8. Select the fields and adjust the filter order using the respective arrows: use the left and right arrows to select or deselect fields, and the up and down arrows to adjust the filter order.
9. Save your changes.

You must rebuild the index after you set up, update, or delete the field browse options.

To rebuild the index after you update the field browse options:

- Click **Indexes** tab and click **Rebuild Index**.
- Select **Full Index Rebuild** and click **Rebuild**.

## Search Limitations

Standard or custom fields on the Product object can be ‌searchable. Additionally, you can make the fields that are common to the Product Attribute Definition object and Product Classification Attribute objects ‌searchable.

You can select a combined total of up to 87 searchable and filterable fields and attributes. There is no specific limit for each type, provided the combined total doesn't exceed 87.

You can't make fields of these data types searchable:

- Geolocation
- Lookup Relationship
- External Lookup Relationship
- Auto Number
- Formula
- Checkbox
- Date
- Date/Time
- Time
- Text Area (Rich)
- Text (Encrypted)

You can't make dynamic attributes of these data types searchable:

- Checkbox
- Date
- Date/Time
- Time

## Use Indexed Data for Product Listing and Search

To use indexed information when users browse and search for products, enable the Use Indexed Data For Product Listing and Search setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87644e316">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87644e316 ">To enable using indexed data from product listing and search:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87644e316 ">
                <ul>
                  <li>Customize Application system permission</li>

                  <li>Product Catalog Management Designer permission set</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

![A screenshot of the Use Indexed Data for Product Listing and Search toggle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_use_indexed_data_toggle.png)

1. From Setup, in the Quick Find box, enter Product Discovery Settings and select it.
2. Enable **Use Indexed Data For Product Listing and Search**.