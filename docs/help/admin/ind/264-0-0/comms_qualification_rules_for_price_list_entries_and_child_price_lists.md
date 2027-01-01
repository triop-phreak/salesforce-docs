---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d11d1bd2f5759aa4f62f60ea1f5a5826a5d3068363ab74ffaf30c0420b27b1f
title: Qualification Rules for Price List Entries and Child Price Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_qualification_rules_for_price_list_entries_and_child_price_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_price_list_entries_and_child_price_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 507e8e4518db99364f197d1659e3efe35bd35e05a7c25788cf9912f103432611
description: In addition to assigning qualification rules to products, promotions, and price lists, you can assign qualification rules to price list entries or to a child price list, which acts as a container for a group of price list entries. This ensures that each customer sees the price that is right for him or her. For example, you might have specific pricing for certain geographies or customer segments, in addition to base pricing. You can use a qualification rule to determine a customer's eligibility for pricing, just like using a qualification rule to determine a customer's eligibility for products or promotions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Qualification Rules for Price List Entries and Child Price Lists

In addition to assigning qualification rules to products, promotions, and price lists, you can assign qualification rules to price list entries or to a child price list, which acts as a container for a group of price list entries. This ensures that each customer sees the price that is right for him or her. For example, you might have specific pricing for certain geographies or customer segments, in addition to base pricing. You can use a qualification rule to determine a customer's eligibility for pricing, just like using a qualification rule to determine a customer's eligibility for products or promotions.

This approach enables you to assign a single product to multiple prices. In some cases, a customer might be eligible for more than one of them. In the end, a single price must be set. To ensure that the correct price is applied, you use the TightestMatchInterface and condition weights.

## Condition Weights

Condition weight is a context dimension general property that is assigned a numeric value from 0 to 60. The TightestMatchServiceImplementation uses the condition weight to calculate the relative weight of a price list entry. The weight is only used for rules that are assigned to price list entries or child price lists and not for rules assigned to products and promotions. For more information, see [Using Condition Weights](https://help.salesforce.com/s/articleView?id=ind.comms_condition_weights.htm&release=264.0.0&type=5 "Condition weight is a general property of context dimensions. Condition weights are numeric values ranging from 0 to 60. These values are used by the TightestMatchInterface to calculate the relative weight of rules assigned to a price list entry.").

## TightestMatchInterface

TightestMatchInterface is provided as part of the managed package. It includes the TightestMatchServiceImplementation, which selects the tightest match price. For more information, see [Using Tightest MatchQualification Rules for Price List Entries](https://help.salesforce.com/s/articleView?id=ind.comms_tightest_match.htm&release=264.0.0&type=5 "Products can have multiple price list entries across child price lists or in a single price list. You can use context rules to determine which price list entry to apply when the product is added to the cart.")

.

## Creating a Qualification Rule

Create qualification rules in Vlocity Product Console using reusable context rule components. For more information, see [Creating Qualification Rule Sets](https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&release=264.0.0&type=5 "Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.") .

## Assigning a Qualification Rule to Price List Entries or Child Price Lists

After creating a qualification rule, you can assign it to a price list entry or a child price list. See [Qualification Rules - Assigning](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___assigning.htm&release=264.0.0&type=5 "There are multiple ways to assign rule sets with qualification rules.") and [Qualification Rules - Deleting](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___deleting.htm&release=264.0.0&type=5 "There are multiple ways to delete rule sets with qualification rules.").