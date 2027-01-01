---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57af1e5278af82daf0315ad34d09126f7cc074994cd615d71eed41e673b6d4d9
title: Manage Group Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_group_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_group_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e80bd87fd70656f18804f21307bed6c7d04fc004b443faf903871f9844cb602
description: Bundled products are grouped under product groups. You can control the number of components that can be added to the bundle hierarchy in the runtime through product group cardinality.
products:
  - Revenue Cloud
release: "264"
---
# Manage Group Cardinality

Bundled products are grouped under product groups. You can control the number of components that can be added to the bundle hierarchy in the runtime through product group cardinality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Group cardinality defines the minimum and maximum number of child components that users can add at run time. Add a nested child group, a product classification, or multiple product components to a root group.

With nested groups, the cardinality of the parent group defines the minimum and maximum number of child groups from which users can select products at run time. When the nested group contains a product classification, the nested group cardinality dictates the minimum and maximum number of product classification-based products that your users can add at run time.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When you use nested groups, the cardinality of groups that contain child groups isn’t enforced at run time. Only the cardinality of the group at the lowest-level is enforced at run time.

When the nested group contains products, the cardinality of the nested group defines the minimum and maximum number of products that users can select at run time.

Here are the available group cardinality options.

 
| Field | Description |
| --- | --- |
| Max Number of Components | The maximum number of distinct components in the group that users can add to the run-time cart. |
| Min Number of Components | The minimum number of distinct components in the group that users you can add to the run time cart. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The maximum number of components must be greater than or equal to the minimum number of components.

- **[Edit Group Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_edit_group_cardinality.htm&release=264.0.0&type=5)**  
    Edit group cardinality to change the minimum and maximum number of distinct components in the group that users can add to the run-time cart.
- **[Override Group Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_group_cardinality.htm&release=264.0.0&type=5)**  
    You can override the group cardinality of groups that are at the second level and beyond in the product hierarchy. When you override the group cardinality, you update the group cardinality while maintaining a record of the original group cardinality. You can revert to the original cardinality by restoring the default cardinality.
- **[Nested Group Cardinality and Product Classification Component Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_nested_group_cardinality_and_product_classification_component_cardinality.htm&release=264.0.0&type=5)**  
    You can add product classification components only under a product group component. The product group component and the product classification component each have their own cardinalities.
- **[Group Cardinality Examples](https://help.salesforce.com/s/articleView?id=ind.product_catalog_cardinality_examples.htm&release=264.0.0&type=5)**  
    To better understand how group cardinality works in Product Catalog Management, refer to these examples.