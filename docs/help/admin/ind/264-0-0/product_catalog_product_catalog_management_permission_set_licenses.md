---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 756d3d7c4d670927640c405f889a4d4772bf856d612f838245a452347c7b3731
title: Product Catalog Management Editions and Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_catalog_management_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6acb09bee5a088efa1585de797a2581cb5a00d322b9419dcbce11a385536a489
description: Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management Editions and Permission Sets

Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## User Interface

Product Catalog Management is available in Lightning Experience.

## Supported Products and Editions

Here's a list of products that provide access to Product Catalog Management.

 
| Product | Editions |
| --- | --- |
| Automotive Cloud | Enterprise, Unlimited, and Developer |
| Consumer Goods Cloud | Enterprise and Unlimited |
| Energy & Utilities Cloud | Enterprise, Performance, and Unlimited |
| Financial Services Cloud | Professional, Enterprise, and Unlimited |
| Health Cloud | Enterprise and Unlimited |
| Life Sciences Cloud | Enterprise and Unlimited |
| Loyalty Management | Enterprise, Performance, Developer, and Unlimited |
| Manufacturing Cloud | Enterprise, Unlimited, and Developer |
| Public Sector Solutions | Enterprise, Unlimited |
| Revenue Cloud | Enterprise, Unlimited, and Developer |
| Unified Catalog | Enterprise, Unlimited, and Developer |

## Product Catalog Management Permission Sets

These permission sets provide the user permissions, permission set license, and access to the objects and fields that are needed to manage and use Product Catalog Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147430e204">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147430e207">Available in these Products</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147430e210">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e204 ">Product Catalog Management Designer</td>

            <td data-label="Available in these Products" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147430e207 ">All supported products</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e210 ">Assign it to the users who set up Product Catalog Management and Product
              Discovery, such as Salesforce admins, catalog admins, and product designers.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e204 ">Product Catalog Management Viewer</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e210 ">Assign it to the users, such as sales reps, who need access to products,
              catalogs, and Product Discovery components.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e204 ">Product Catalog Management Customer Community User</td>

            <td data-label="Available in these Products" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d147430e207 ">
              <ul>
                <li>Automotive Cloud</li>

                <li>Health Cloud</li>

                <li>Life Sciences Cloud</li>

                <li>Manufacturing Cloud</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e210 ">Assign it to the customers who need access to products, catalogs, and Product
              Discovery components to purchase products.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e204 ">Product Catalog Management Partner Community User</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d147430e210 ">Assign it to the partners who need access to products, catalogs, and Product
              Discovery components to sell products.</td>

          </tr>
        </tbody>
      </table>

See [permissions enabled in a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&type=5&language=en_US) and review your cloud’s documentation.

If you don't see your product here, contact your account executive.

## Permission Customization

To make sure that users always have the latest default permissions, we recommend the use of permission set groups instead of cloning permission sets. If you customize Product Catalog Management, for example, by adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, create and use permission set groups to assign the prebuilt Product Catalog Management permission sets and your custom permission sets.

#### See Also

- [Revenue Cloud License Comparison](https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&language=en_US)
- [Assign Revenue Cloud Permission Sets to Your Users](https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_permission_sets_table.htm&language=en_US)