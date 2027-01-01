---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d005a4283a1cd76b2cbe0ffebe40969a9e69003a9a93bec73cf5e8834a354eca
title: Commercial Auto Root Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_commercial_auto_root_product_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_root_product_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67acd5bfdac425ea168583836ea4d400b49f278b203e23d62b2cebe1820878dc
description: The root product spec is the container for the Commercial Auto product model. The system uses the data stored in this product model in downstream business processes, including quoting, and issuing policies.
products:
  - Insurance
release: "264"
---
# Commercial Auto Root Product

The root product spec is the container for the Commercial Auto product model. The system uses the data stored in this product model in downstream business processes, including quoting, and issuing policies.

The Vehicle insured item spec is a child of the Location insured item spec, which makes Vehicle a grandchild of the Commercial Auto root product. This hierarchy creates a parent > children > grandchildren product structure. When the Commercial Auto product is rated out for quoting and a policy gets issued, multiple vehicles can be associated with one location. The vehicle records are stored only once, despite being associated with multiple locations.

![The product structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-693aac86-59c8-bc87-e4d1-a618206a2d03-en.png)

The Commercial Auto root product contains a number of coverages, all of which are associated with the Location insured item as a parent insured item. This structure makes Commercial Auto a multi-instance product model. This means that whenever a quote is rated out for this product, each location in the quote can have its own different levels of coverage.

![The Coverage tab on the Product UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-1947742d-6856-cf00-04f3-b716159f5779-en.png)

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").