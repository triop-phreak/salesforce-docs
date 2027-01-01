---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1921ce6fbe3715b2bbb1f7bc08c94ae70a5c9d1c7b7c64393a6dc67c04bca48f
title: Add Insured Items to a Commercial Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_insured_items_to_a_commercial_quote_613624.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_insured_items_to_a_commercial_quote_613624.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d5fde83161cbec65490f85323a9fbb75b922ba5c768d8b19ca7a4d3ea4fda50
description: You can add insured items to a commercial product in a quote to provide additional coverage.
products:
  - Insurance
release: "264"
---
# Add Insured Items to a Commercial Quote

You can add insured items to a commercial product in a quote to provide additional coverage.

1. From the Quote list page, open the quote you want to add to.
2. On the Insurance Commercial Quote LWC, click the carat on the right side of the card for the product you are adding the insured item to.
3. From the dropdown menu, select **Add** InsuredItemName.
4. On the **Add** InsuredItemName window, fill out the information about the item, then click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Adding or editing insured items and coverages triggers optional coverage and attribute rules.
    
    The quote details appear.

The system runs the optional coverage rules.

Coverages appear under the insured item name. Any optional coverages that the rules evaluate as true include configurable attributes and a red rating amount. (The amount = 0 until you rate the product.)

[Add a Commercial Grandchild Insured Item to an Insured Item or Party](https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_commercial_grandchild_insured_item_to_an_insured_item_or_party_613664.htm&release=264.0.0&type=5 "If you're working with a multi-instance insurance product with grandchild insured items, you can add a grandchild item to an existing insured item on a commercial quote.")