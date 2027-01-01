---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5176e667788c1766505878e0ad20f24a1d9abc889abf0e60e6338978d77760db
title: Replace Deprecated Permissions Set for Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_discovery_personas_and_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_discovery_personas_and_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a196e5489ead2afc419e1b9d5209cb505d0c4503da99deceb4a7ac0a96edf31
description: Product Discovery includes a permission set for admins who set up Product Discovery, and a permission set for users who browse products. In Winter '25, the Product Discovery permission set license and permission sets are deprecated. The permissions required to access Product Discovery are available in Product Catalog Management permission set licenses and permission sets. So assign the Product Catalog Management permission sets, and then unassign the Product Discovery permission sets.
products:
  - Revenue Cloud
release: "264"
---
# Replace Deprecated Permissions Set for Product Discovery

Product Discovery includes a permission set for admins who set up Product Discovery, and a permission set for users who browse products. In Winter '25, the Product Discovery permission set license and permission sets are deprecated. The permissions required to access Product Discovery are available in Product Catalog Management permission set licenses and permission sets. So assign the Product Catalog Management permission sets, and then unassign the Product Discovery permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

The Product Discovery User permission set has a subset of permissions available in the Product Catalog Management Viewer permission set. And the Product Discovery Admin permission set has a subset of permissions available in the Product Catalog Management Designer permission set.

1. If needed, clone and customize the Product Catalog Management Viewer and the Product Catalog Management Designer permission sets.
2. Assign the Product Catalog Management Viewer and the Product Catalog Management Designer permission sets to users.
3. Unassign the Product Discovery User and Product Discovery Admin permission sets.

#### See Also

- [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)