---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fc253a061a77db5407420c474dad57e2a64ac46d2dc69ed636f788b223bdacc
title: Single Instance Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_single_instance_products_603913.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_single_instance_products_603913.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 269c21e1cedd12642b8b8fe6ac63356e8fcf5503e1fbda228c0d730fb0d9db93
description: A single instance insurance product model describes an insurance product that has only one instance of any given insured item (or insured party). For example, at runtime, a simple renter's insurance product allows only one instance of an insured item.
products:
  - Insurance
release: "264"
---
# Single Instance Products

A single instance insurance product model describes an insurance product that has only one instance of any given insured item (or insured party). For example, at runtime, a simple renter's insurance product allows only one instance of an insured item.

Single instance single root products can only include one instance of an insured item per quote and per policy.

Here's an example of a single instance product structure:

![Illustrates a single instance product model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/single_instance_product_model.png)

In single instance product models, you associate an insured item spec to the root product spec, and you associate all the coverage specs to the root product spec.