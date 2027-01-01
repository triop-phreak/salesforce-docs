---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4f4722c2eec32cd0406455f26d28c64a98dab8bf012ad81f5d4b13afe1fd321
title: Apply Context Rules to an Offering in the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_apply_context_rules_to_an_offering_in_the_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_apply_context_rules_to_an_offering_in_the_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9848def0bd77be147b8ff7d043a29f4469e8bace10b72dcc77712537395c2664
description: With a qualification rule, you can control whether an offering appears in the Qualified or Disqualified tab in the industries CPQ Cart. A qualification rule determines a customer's eligibility to receive a product or promotion before it is added to the cart. You can assign a rule to a product specification or offering.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Apply Context Rules to an Offering in the Product Designer

With a qualification rule, you can control whether an offering appears in the Qualified or Disqualified tab in the industries CPQ Cart. A qualification rule determines a customer's eligibility to receive a product or promotion before it is added to the cart. You can assign a rule to a product specification or offering.

Before You Begin

- [Create a qualification rule set and the required scope, dimension, and rule](https://help.salesforce.com/s/articleView?id=ind.comms_create_qualification_rule_sets.htm&release=264.0.0&type=5 "Create qualification context rules as rule sets in Vlocity Product Console using reusable context rule components.") in the Vlocity Product Console.
- [Create an offering](https://help.salesforce.com/s/articleView?id=ind.comms_create_offerings_in_the_product_designer.htm&release=264.0.0&type=5 "After you define product specifications, you can associate them with prices, promotions, and context rules to create offers or commercial products that customers can purchase.").
- [Create a product specification](https://help.salesforce.com/s/articleView?id=ind.comms_create_product_specifications_in_the_product_designer.htm&release=264.0.0&type=5 "A Product specification is a record in the product object. Create product specifications from your object types. Product specifications inherit all fields, attributes, and layouts defined for the associated object type.").

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Example:

A 5G network plan is available for customers in select locations. Monique creates and applies a qualification rule to the 5G Ultra Plan offering so that only clients in those locations can get the 5G Ultra Plan.

1. From the Vlocity Product Designer, click the down arrow button, and select **Products**.
2. From the Products list, click an offering or product specification.
    
    The product opens in a new tab.
3. In the Context Rules tab, click the + icon on a rule set in the Qualification Rule Sets panel to add it to the offering.
    
    All qualification rules are shown. Other types of context rules are not listed.
    
    The context rule is assigned to the offering and shows in the Context Rules list.
4. To remove a rule set from an offering, click the ![A trashcan icon for delete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_objectmapper_trash.jpg) icon for an assigned rule.

The context rule is assigned to the offering and shows in the Context Rules list.

![The context rules tab with a rule assigned to the offering](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_context_rule_add_upc.png)