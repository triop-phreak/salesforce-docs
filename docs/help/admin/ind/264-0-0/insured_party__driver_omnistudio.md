---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8dfe323ca06fe741304bb6cb0dadb93e9ca41601259e406799bc90bfd7e7e2b
title: "Insured Party: Driver"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insured_party__driver_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insured_party__driver_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b329a2d3fa0fbba8e2855928d7217ca434d3ba6a5194a31da4a61fc876d5e87d
description: The insured party spec represents drivers for an auto insurance product. It's a child of the Insured Item spec.
products:
  - Insurance
release: "264"
---
# Insured Party: Driver

The insured party spec represents drivers for an auto insurance product. It's a child of the Insured Item spec.

- Name: **Auto Driver**
- Code: **autoDriver**

It contains attributes, all from the Auto Driver attribute category.

Values for these attributes get collected from the end customer who's shopping for insurance. Vlocity Insurance uses many of these attributes to help rate (price) the Multi Auto product.

Each attribute is configured for this insured party spec on the right pane of this page. Click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

![The Product UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-3192a44a-874e-5f90-120f-d170f37451a0-en.png)

To learn more about insured party specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").