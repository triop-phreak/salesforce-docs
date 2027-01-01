---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec37825c9ed1f67cebdef9f2c2f23cfb1286116f8066529f49df310253c5b52f
title: "Insured Item: Vehicle"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insured_item_vehicle_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insured_item_vehicle_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f2bc8d51b9462ce99bb8f59f5a5ebd83b236e018cf370e4670548b5cfc1b1b2
description: The Insured Item Spec is the spec for vehicles to be insured.
products:
  - Insurance
release: "264"
---
# Insured Item: Vehicle

The Insured Item Spec is the spec for vehicles to be insured.

- Name: **Vehicle**
- Product Code: **autoVehicle**

It contains attributes that apply to a vehicle, all in the Auto Vehicle attribute category.

Values for these attributes get collected from the end customer who's shopping for insurance. Insurance uses many of these attributes to help rate (price) the Multi Auto product.

Each attribute is configured for this insured item spec on the right pane of this page. Click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

![The Product UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b9a4f417-4a57-2d85-17eb-08efb54b78a0-en.png)

To learn more about insured item specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").