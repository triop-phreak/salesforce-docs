---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df35b9391fe0aff3f322feed60e54fb4d78db02b92f73398eaefdcb960fd9f3b
title: Insurance Insured Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_insured_items_614670.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_insured_items_614670.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dae336b2247a24161be9c1eaa9249923e470e1cfbe338cfe6032bfcff4868c8b
description: The insured item data in the quote gets pulled from the insured item specs associated with the root product that's been quoted.
products:
  - Insurance
release: "264"
---
# Insurance Insured Items

The insured item data in the quote gets pulled from the insured item specs associated with the root product that's been quoted.

Each insured item on a quote is stored as a separate quote line item.

Vlocity uses the root product(s) as the basis for storing coverages and creating relationships between coverages, insured items, insured parties, and root products in the quote data model.

The root insurance product model contains all the insurance product information. This includes the structure Vlocity uses to create relationships between coverages and insured items, relationships between grandchild insured items and insured items, and so on.

If an insured item applies directly to the root product on the root insurance product model, the Parent Item Id and Sub Parent Item Id contain the same value (the root product's quote line item Id).

The insured item details come from the insured item specs associated with the root product.

To modify any insured item on this quote, click the **Edit** button at the top right of the insured item's section.