---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 604339bc96bd359250d490aa44220a82a31cc725c94817329ad8f84d5e545f5e
title: Configure Relies On Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_relies_on_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_relies_on_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4993525cf890799aae26bb95c74f461d57bd7ba0469c8442da918f534d011581
description: Assign the Relies On scope to a technical product, then in an order, create an Order Product Relationship between the commercial products that decompose to that technical product.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Relies On Scope

Assign the Relies On scope to a technical product, then in an order, create an Order Product Relationship between the commercial products that decompose to that technical product.

The Relies On scope allows you to have unrelated commercial products decompose to a single instance of a technical product.

1. In the catalog, set the scope of the technical product to **Relies On**.
2. In the catalog, configure two or more commercial products to decompose to the relevant technical product. That is, create a decomposition relationship between the commercial products and the technical product.
3. If you're setting up attribute or field mapping between two commercial products and a technical product: In the catalog, set the scope of the commercial products to **Relies On**.
4. In the order, configure the commercial products to have an Order Product Relationship with each other, using the Relationship Type of **Relies On**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    - If you're not mapping attribute or field values to the technical product: It doesn't matter which commercial product relies on which.
    - If you're mapping attribute or field values to the technical product: The product that relies on a product passes its own values to the technical product, as well as the values from the relied on product.