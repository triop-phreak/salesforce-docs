---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a0cc0ca2451c4b07ca0c381ea0e3d6bb0ee4a04d0fefec47f32a92a0c6713ec
title: Insurance Coverages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insurance_coverages_614643.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_coverages_614643.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d544117b310635523c44a065df289d373c71d668240e2fa84add35244fb1324
description: Vlocity uses the root product(s) as the basis for storing coverages and creating relationships between coverages, insured items, and root products in the quote data model.
products:
  - Insurance
release: "264"
---
# Insurance Coverages

Vlocity uses the root product(s) as the basis for storing coverages and creating relationships between coverages, insured items, and root products in the quote data model.

Each coverage on a quote is stored as a separate quote line item.

The root insurance product model contains all the insurance product information. This includes the structure Vlocity uses to create relationships between coverages and insured items, relationships between grandchild insured items and insured items, and so on.

If a coverage applies directly to the root product on the insurance product model, the coverage's Parent Item Id and Sub Parent Item Id have the same value (the root product's quote line item Id).

Coverage details get pulled from the coverage specs associated with the root product.

This is a list of the insured items that contain coverages on the Coverages tab. Click the arrow on the left to open an insured item to see its coverages.

If a specific coverage includes more data than Vlocity can show on one line, click **More** on the right of that coverage to see all the coverage's quote data.