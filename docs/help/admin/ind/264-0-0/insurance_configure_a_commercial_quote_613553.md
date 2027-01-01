---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7be082d1339f54616b8f44eff540b0a155ec305c1f7d422fe67e313ec7f3086c
title: Configure a Commercial Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_a_commercial_quote_613553.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_commercial_quote_613553.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31b5c46bc2bb5918739c2b0e27c900e8f54979aeea6950ccd6c8bac780743614
description: Once you have created a Commercial quote, you can configure it to provide your customer with exactly the coverage they need.
products:
  - Insurance
release: "264"
---
# Configure a Commercial Quote

Once you have created a Commercial quote, you can configure it to provide your customer with exactly the coverage they need.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

The state of a quote affects the changes you can make to it. For example, if a quote is **Issued**, you can't modify it because a policy has already been issued from it. Create another quote instead. Also, states in the Quote State Model can be configured to prevent certain changes. If a state is set up with **No Delete** selected, you can't remove insured items, parties, or coverages from a quote in that state. With **No Update** selected, quote line items are read-only in that state. For more information about state models, see [Overview of State Models, Transitions, Rules, and Actions](https://help.salesforce.com/s/articleview?id=ind.os_overview_of_state_modelstransitionsrulesand_actions_179897.htm&type=5).

- **[Add Products to a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_add_products_to_a_commercial_quote_613596.htm&release=264.0.0&type=5)**  
    Add a product to a commercial quote to start configuring it. You must add a product to a quote before you can add insured items or parties.
- **[Add Insured Items to a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_add_insured_items_to_a_commercial_quote_613624.htm&release=264.0.0&type=5)**  
    You can add insured items to a commercial product in a quote to provide additional coverage.
- **[Add a Commercial Grandchild Insured Item to an Insured Item or Party](https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_commercial_grandchild_insured_item_to_an_insured_item_or_party_613664.htm&release=264.0.0&type=5)**  
    If you're working with a multi-instance insurance product with grandchild insured items, you can add a grandchild item to an existing insured item on a commercial quote.
- **[Modify Details and Attributes on a Grandchild Insured Party or Item on a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_modify_details_and_attributes_on_a_grandchild_insured_party_or_item_on_acommercial_quote_613689.htm&release=264.0.0&type=5)**  
    You can modify the attributes and details of a Grandchild insured item or insured party to provide your commercial quoting customer with exactly the coverage they need.
- **[Remove an Insured Item from a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_remove_an_insured_item_from_a_commercial_quote_613706.htm&release=264.0.0&type=5)**  
    You can remove an insured item (or grandchild insured item) from a commercial quote to provide your customer with the necessary coverage when their needs change.
- **[Add a Coverage to a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_coverage_to_a_commercial_quote_613724.htm&release=264.0.0&type=5)**  
    You can add a coverage at the product, insured item or party, or the grandchild insured item or party level.
- **[Remove a Coverage from a Commercial Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_remove_a_coverage_from_a_commercial_quote_613754.htm&release=264.0.0&type=5)**  
    You can remove a coverage from a commercial quote if it is no longer needed.