---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23c2b52bfa23063ae584e3fccd25813408d40ba07878d2e869f06ea1facb1751
title: Product Catalog Management Personas for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_catalog_management_personas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_personas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2c68c592a6c41d88da72393b9570408c159e73ee90b42e32d0d797273a7db0f
description: Explore the different types of users who work with Product Catalog Management and the permission sets they need.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management Personas for Revenue Cloud

Explore the different types of users who work with Product Catalog Management and the permission sets they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

## Create Users and Profiles

To begin, create users for Product Catalog Management. Then assign users the appropriate permission sets. To help you plan, refer to the Product Catalog Management personas table.

When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

  
| Persona | Description | Required Permission Sets |
| --- | --- | --- |
| Salesforce Admin | Administers Product Catalog Management, integrates Product Catalog Management features, and assigns permission set groups to admins who handle specific areas; for example, a catalog admin. Only Salesforce admins can set up Specification Types. | Product Catalog Management Designer |
| Catalog Admin | Creates and manages attributes, attribute categories, product classifications, product classification attributes, product catalogs, and product categories. | Product Catalog Management Designer |
| Product Designer | Creates and manages products, product groups, product attributes, product components, product relationships, and Qualification Rules. The Product Designer also assigns products to product categories. | Product Catalog Management Designer |
| Product Discovery Admin | Manages features and settings. The Product Discovery Admin also customizes product browsing experience in Lightning App Builder and Experience Builder. | Product Catalog Management Designer |
| Sales Agent | Browses catalogs and products, and can optionally create quotes, and place orders. | Product Catalog Management Viewer |
| Partner Community User | Sells Product Catalog Management products to their customers via the partner community portal. | Product Catalog Management Partner Community User |
| Customer Community User | Purchases Product Catalog Management products from the customer community portal. | Product Catalog Management Customer Community User |

Assign [permission sets](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&release=264.0.0&type=5 "Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.") to your users based on their persona.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&language=en_US)