---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0fa1cebe1a4bd0a2add60e33f72fb454c79ccfca53fe7812144f7efe343e6c7
title: Associate a Product Class to an Existing Root Product Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_associate_a_product_class_to_an_existing_root_product_spec_606419.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_associate_a_product_class_to_an_existing_root_product_spec_606419.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74710cc7d7cf357e0dc7f2d5f8d5fa589fa1d197cbf73c23abe148385e392139
description: When you associate a product class to an existing root product spec, the root product spec inherits all the coverages, insured items, insured parties, attributes, and rules from the parent class you select. These items add to whatever items are already present in the root product spec. They do not replace similar or identical items.
products:
  - Insurance
release: "264"
---
# Associate a Product Class to an Existing Root Product Spec

When you associate a product class to an existing root product spec, the root product spec inherits all the coverages, insured items, insured parties, attributes, and rules from the parent class you select. These items add to whatever items are already present in the root product spec. They do not replace similar or identical items.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

Vlocity recommends you go through your root product spec after you associate a product class. Make sure you don't have any duplicate items.

If you do have duplicate items inherited from the product class, delete the original (not inherited) versions.

1. Open the root product spec and go to the **Details** tab.
2. At the top right, click **Edit**.
    
    You may need to click the down-arrow at the top right to find **Edit**.
3. On the **Edit** window, go to **Parent Class**.
4. Find the parent class in the list and choose it.
5. Click **Save**.