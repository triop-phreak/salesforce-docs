---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13974a7dee500dd8ef63f6abcac682b0cbbae5ac5b66eeb3054d4e929559cefb
title: Product Catalog Management Data Model and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_catalog_management_permissions_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_catalog_management_permissions_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44c8436a1f406c0339105bc33e0de20b558deecbfee7c51f61283602a60b2c00
description: To get started with Product Catalog Management in Life Sciences Cloud, assign permission sets to your user profiles based on their required level of access. Here’s the set of permissions and objects that you get with Product Catalog Management.
products:
  - Life Sciences
release: "264"
---
# Product Catalog Management Data Model and Permissions

To get started with Product Catalog Management in Life Sciences Cloud, assign permission sets to your user profiles based on their required level of access. Here’s the set of permissions and objects that you get with Product Catalog Management.

## Permissions

Product Catalog Management uses these permission sets.

  
| Permission Set | Permission Set License | Purpose |
| --- | --- | --- |
| Product Catalog Management Customer Community User | Product Catalog Management Customer Community User | Provides customer community users with read access to Product Catalog Management features and objects. |
| Product Catalog Management Designer | Product Catalog Management Designer | Provides access to Product Catalog Management features and objects. |
| Product Catalog Management Partner Community User | Product Catalog Management Partner Community User | Provides partner community users with read access to Product Catalog Management features and objects. |
| Product Catalog Management Viewer | Product Catalog Management Viewer | Provides read access to Product Catalog Management features and objects. |
| Product Catalog Features for Sales Agreements | Manufacturing Sales Agreements Psl | Gives users access to the product catalog management features for Sales Agreements. |
| ProductCatalogManagementC2CPermSet | Cloud Integration User | Provides read access to Product Catalog Management objects using API. |

## Data Model

Product Catalog Management uses these objects.

 
| Object | Purpose |
| --- | --- |
| Attribute Category | Captures logical grouping of reusable attributes for product definition. |
| Product Attribute Definition | Defines the relationship between products and their attributes. |
| Product Classification | Stores a template that holds a collection of dynamic attributes, which you can use to quickly define and create multiple products that are similar yet different. |
| Product Configuration Rule | Sets up the validation, inclusion, and exclusion rules for products in the selling process. |
| Product Specification Type | Defines customized product terminology unique to an industry through user-provided specifications. |

#### See Also

- [Product Catalog Management Editions and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&language=en_US)
- [Product Catalog Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/pcm_std_objects_parent.htm)