---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe3620c8aedf8faf9904e8bf11302943c217a80825c77f6979473fb8db62b4eb
title: Configure Mapping with a Relies On Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_mapping_with_a_relies_on_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_mapping_with_a_relies_on_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8c75db6864dc446b357aaeaa157ccb9ff9d5d46b9112e110f9f83ca570ee01
description: If a commercial product relies on another, you can use the Related Product option to map attributes from that relied on product to a technical product.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Mapping with a Relies On Relationship

If a commercial product relies on another, you can use the Related Product option to map attributes from that relied on product to a technical product.

Configure a Relies On relationship in the catalog, then configure mapping. Finally, in the order itself, configure the relevant order line items to have a Relies On relationship.

1. In the catalog, configure a commercial product to rely on another commercial product.
2. Set up attribute and field mapping for the product that relies on the other one, selecting **Related Products** from the **Mapping Source** dropdown menu.
3. In each relevant order, configure the commercial products to have an Order Product Relationship with each other, using the Relationship Type of **Relies On**.