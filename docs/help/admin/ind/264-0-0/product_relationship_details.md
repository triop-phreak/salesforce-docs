---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5358e87bdbccd4793597538489e129350eb6f44016dd20606a6bc4b68d06cbb1
title: Product Relationship Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_relationship_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_relationship_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d3d39800e35cb6d8d88dd43615bea26dd20d6b96d4c70b5aa0597a7f2d266b8
description: This guide outlines how to create a product relationship in EPC by providing essential details such as the relationship name, source and related products, and quantity parameters. To link products effectively and manage their product dependencies, refer to the table.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Relationship Details

This guide outlines how to create a product relationship in EPC by providing essential details such as the relationship name, source and related products, and quantity parameters. To link products effectively and manage their product dependencies, refer to the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Product Relationship Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter a name for the relationship in the format of Product 1 relies on Product 2, so that a sales agent can understand the context of the relationship from its name. For example, Unlimited Data Add-on Relies on Business Postpaid Pro Plan.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Product</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter or select the product that relies on a related product.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Relationship Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Set the type to Relies On for linear relationships.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Related Product</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter/select the related product.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Max Quantity</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the maximum quantity of the related product that you can link.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Min Quantity</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the minimum quantity of the related product that you can link. The minimum quantity must be less than or equal to the maximum quantity.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Default Quantity</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the default quantity of the related product. The default quantity must be in between the minimum and maximum quantity values.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Parameter</td><td class="slds-cell-wrap" style="vertical-align:top;">Use Action Parameter to define the attribute propagation rules according to the specified syntax. For more information on the syntax, see <a href="https://help.salesforce.com/s/articleView?id=ind.attribute_propagation_for_pricing_in_linear_relationships.htm&amp;release=264.0.0&amp;type=5" title="Attribute Propagation allows attribute values from the target product instance to be propagated to the source product instance, enabling their use in pricing calculations. The user can define how propagation occurs at runtime by using a specific syntax when creating the product relationship.">Attribute Propagation for Pricing in Linear Relationships</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reverse Min Quantity</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the minimum quantity of the related product that you can link.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reverse Max Quantity</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the maximum quantity of the related product that you can link.</td></tr></tbody></table>

See Also: [Linear Relationships Between Products](https://help.salesforce.com/s/articleView?id=ind.comms_inear_relationships_between_products.htm&release=264.0.0&type=5 "A Linear Relationship is a product modeling pattern designed for complex Enterprise Products. It provides an alternative to traditional hierarchical modeling, streamlining the process and reducing the complexities often found in hierarchical structures.").