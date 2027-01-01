---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51279cf5110aa674d6a41d8806137dc2011cda1ff3a0c63664d489d98cdccede
title: Qualification Rules - Assigning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_qualification_rules___assigning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules___assigning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa39a377480c78e450c226de74e6f258aaa5ce88752a8ad2215804e473a34b96
description: There are multiple ways to assign rule sets with qualification rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Qualification Rules - Assigning

There are multiple ways to assign rule sets with qualification rules.

## Qualification Rules - Assigning to Price List Entries via Price Lists

To assign a qualification rule to a price list entry via a price list:

1. In Vlocity Product Console, under Pricing, find the price list to which you want to assign a context rule.
2. Click the PRICE LIST NAME or the edit icon to open the price list for editing.
3. In the left sidebar, click **Price List Entries**.
4. In the **Price List Entries** facet, scroll to find the price list entry to which you want to assign the context rule.
5. Click the edit icon. The **PRICE LIST ENTRY** pane appears on the right.
6. In the **PRICE LIST ENTRY** pane, click the CONTEXT RULES tab at the top of the pane.
7. In the **PRICE LIST ENTRY** pane, click **Add Rule Set**. The **Add Rule Set** dialog opens.
8. In the **Add Rule Set** dialog, search for and select the context rule you want to assign.
9. In the **Add Rule Set** dialog, click **Save**.
10. The context rule you assigned will now appear in the **Context Rules** facet **QUALIFICATION** list.

## Qualification Rules - Assigning to a Child Price List

You can assign qualification rules directly to a price list entry. However, if you want to assign the same rule to many price list entries, it is usually easier to group price list entries in a child price list and assign the context rule to the child price list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Price list entries on a child price lists will be weighted higher than price list entries on a regular price list. See [Condition Weights](https://help.salesforce.com/s/articleView?id=ind.comms_condition_weights.htm&release=264.0.0&type=5 "Condition weight is a general property of context dimensions. Condition weights are numeric values ranging from 0 to 60. These values are used by the TightestMatchInterface to calculate the relative weight of rules assigned to a price list entry.").

To assign a qualification rule to a child price list:

1. In Vlocity Product Console, under Pricing, find the price list that contains the child price list to which you want to assign a context rule.
2. Click the PRICE LIST NAME or the edit icon to open the price list for editing.
3. In the left sidebar, click **Hierarchy**.
4. Click the name of the child price list to which you want to assign a context rule.
5. In the left sidebar, click **Context Rules**.
6. In the **Context Rules** facet, click **Add Rule Set**. The **Add Rule Set** dialog opens.
7. In the **Add Rule Set** dialog, search for and select the context rule you want to assign.
8. In the **Add Rule Set** dialog, click **Save**.
9. The context rule you assigned will now appear in the **Context Rules** facet **QUALIFICATION** list.

## Qualification Rules - Assigning to Products

To assign a qualification context rule to a product:

1. In Vlocity Product Console, under Product Management, find the product to which you want to assign a context rule.
2. To open the product for editing, click the **PRODUCT NAME** or the edit icon.
3. In the left sidebar, click **Context Rules**.
4. In the Context Rules facet, click **Add Rule Set**. The Add Rule Set dialog opens.
5. In the Add Rule Set dialog, search for and select the context rule you want to assign.
6. In the Add Rule Set dialog, click **Save**.
7. The context rule you assigned to the product will now appear in the Context Rules facet QUALIFICATION list.

## Qualification Rules - Assigning to Promotions

To assign a qualification context rule to a promotion:

1. In Vlocity Product Console, under Product Management, find the promotion to which you want to assign a context rule.
2. Click the **PROMOTION NAME** or the edit icon to open the promotion for editing.
3. In the left sidebar, click **Context Rules**.
4. In the Context Rules facet, click **Add Rule Set**. The Add Rule Set dialog opens.
5. In the Add Rule Set dialog, search for and select the context rule you want to assign.
6. In the Add Rule Set dialog, click **Save**.
    
    The context rule you assigned to the promotion is displayed in the Context Rules facet QUALIFICATION list.

## Qualification Rules - Assigning to Price List Entries via Products

There are two ways to assign a rule set to a price list entry, depending on how you access the price list entry. You can access price list entries from a price list or from a product.

When you access a price list entry from a product, you will be able to see all price list entries for that product across multiple price lists, which provides a useful perspective.

To assign a qualification rule to a price list entry via a product:

1. In Vlocity Product Console, under Product Management, find the product that has the price list entry to which you want to assign a rule set.
2. Click the PRODUCT NAME or the edit icon to open the product for editing.
3. In the left sidebar, click **Pricing**.
4. In the **Pricing** facet in the **CHARGES** list, find (or create) the price list entry to which you want to assign the context rule.
5. Click the edit icon. The **PRICE LIST ENTRY** pane appears on the right.
6. In the **PRICE LIST ENTRY** pane, click the CONTEXT RULES tab at the top of the pane.
7. In the **PRICE LIST ENTRY** pane, click **Add Rule Set**. The **Add Rule Set** dialog opens.
8. In the **Add Rule Set** dialog, search for and select the context rule you want to assign.
9. In the **Add Rule Set** dialog, click **Save**.
10. The context rule you assigned will now appear in the **Context Rules** facet **QUALIFICATION** list.