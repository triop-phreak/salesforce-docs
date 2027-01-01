---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f378dd0c94e1a665ef3249fe1b6d946ff8658e0204fb9aabb1ac7bbd078dc368
title: Add Insured Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_insured_items_612518.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_insured_items_612518.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c4245e4c36df074c2239d6b9377e0191156dd5e6567de14a56e22bc2855315c
description: You can add insured items to a product in a quote to provide additional coverage.
products:
  - Insurance
release: "264"
---
# Add Insured Items

You can add insured items to a product in a quote to provide additional coverage.

1. From the Quote list page, open the quote you want to add to.
2. On the **Quote LWC** tab click the carat on the right side of the card for the product you are adding the insured item to.
3. From the dropdown menu, select **Add** InsuredItemName.
4. On the **Add** InsuredItemName window, fill out the information about the item, then click **Save**.
    
    The quote details appear.

The system runs the optional coverage validation rules.

Coverages appear under the insured item name. Any optional coverages that the rules evaluate as true include configurable attributes and a red rating amount. (The amount = 0 until you rate the product.)