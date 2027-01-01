---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9b6044b2b9b8214658970b6ee536b2571c4114cc468143ab66388d301e8051b
title: Multi Auto Root Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_auto_root_product_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_root_product_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3ce1648b0522b6792f793c52a3743626945a4316fa946235c4bc81dc6eaa68
description: The root product spec is the container for the Multi Auto product model. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.
products:
  - Insurance
release: "264"
---
# Multi Auto Root Product

The root product spec is the container for the Multi Auto product model. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

The Auto Driver insured party spec is a child of the Vehicle insured item spec, which makes Auto Driver a grandchild of the Multi Auto root product. This hierarchy creates a parent > children > grandchildren product structure. When the Multi Auto product is rated out for quoting and a policy gets issued, multiple drivers can be associated with one vehicle. The driver records are stored only once, despite being associated with multiple vehicles.

The Multi Auto root product contains a number of coverages, all of which are associated with the Vehicle insured item as a parent insured item. This structure makes Multi Auto a multi-instance product model. This means that whenever a quote is rated out for this product, each vehicle in the quote can have its own different levels of coverage.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").