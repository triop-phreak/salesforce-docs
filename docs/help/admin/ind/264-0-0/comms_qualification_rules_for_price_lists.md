---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2344a05927466d7bf5755037bb3f8896325e0e61d08084da56dbd85fbd22858
title: Qualification Rules for Price Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_qualification_rules_for_price_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_price_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 579ab82aa1b83f6faa6e56def316bbe44155e25a74ede20c3bf09f5ca732bca4
description: You can use qualification context rules to control displaying price lists in Industries Cart's Price List picklist. You can ensure that customers order from the correct price list according to your business rules. The Price List picklist in Industries Cart displays all price lists that a customer is eligible to use based upon rule conditions. Any price lists that a customer is not eligible to use does not appear in the list. For example, you may want to ensure that consumer accounts cannot order from a B2B price list, and business accounts cannot order from a B2C price list.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Qualification Rules for Price Lists

You can use qualification context rules to control displaying price lists in Industries Cart's **Price List** picklist. You can ensure that customers order from the correct price list according to your business rules. The **Price List** picklist in Industries Cart displays all price lists that a customer is eligible to use based upon rule conditions. Any price lists that a customer is not eligible to use does not appear in the list. For example, you may want to ensure that consumer accounts cannot order from a B2B price list, and business accounts cannot order from a B2C price list.

**Using Qualification Context Rules To Control Displaying the Price Lists**

![An 'Account Type = Consumer' rule hides the B2B Price List but leaves the B2C Price List selectable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/qualification_rule_price_list.jpg)

You create qualification rules in Vlocity Product Console using reusable context rule components. For more information, see [Creating Qualification Rule Sets](https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&release=264.0.0&type=5 "Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.").

After creating a qualification rule, you can assign it to a price list. For more information, see [Qualification Rules - Assigning](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___assigning.htm&release=264.0.0&type=5 "There are multiple ways to assign rule sets with qualification rules.") and [Qualification Rules - Deleting](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___deleting.htm&release=264.0.0&type=5 "There are multiple ways to delete rule sets with qualification rules.").