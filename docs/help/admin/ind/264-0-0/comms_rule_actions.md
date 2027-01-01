---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c59e5444c1484397c5596e7874f435fa05c50cf0bd471d2121ca14c59a4ac3a7
title: Rule Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_rule_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_rule_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9921d1550df7d0bf5350b8ce6b0e6f18f518b38cce8531b9d374cb653e509e85
description: Rule actions define the changes that a rule makes on qualified objects. A rule action can be an offering procedure, a product relationship, a calculation procedure, or another procedure, such as a call to Apex code. Different rule types use different rule actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Rule Actions

Rule actions define the changes that a rule makes on qualified objects. A rule action can be an offering procedure, a product relationship, a calculation procedure, or another procedure, such as a call to Apex code. Different rule types use different rule actions.

You can specify the sequence in which rules execute rule actions. You can associate rule actions with evaluation entity filters. If the rule action in an entity filter evaluates to false, then the action will not be executed. The available rule actions vary by rule type.

Rules can perform the following actions:

- Require: If a customer adds Product A, require that she also adds Product B.
- Recommend: If a customer adds Product A, recommend that he also adds Product B.
- Exclude: If a customer adds Product A, stop her from adding Product B.
- Order add, or automatically add: If a customer adds Product A, automatically add Product B.
- Order replace, or switch: If a customer adds Product A, replace it with Product B.
- Order remove, or automatically remove: If a customer adds Product A and Product B, automatically remove Product B.

The rule actions on eligibility and availability rules are offering procedures, special procedures for presenting products and offers. Offering procedures are Exclusions or Inclusion. SeeCreate Offering Procedure Rule Actions.

## Create Offering Procedure Rule Actions

The rule actions on eligibility and availability rules are offering procedures. These are special procedures for presenting products and offers. Offering procedures include Exclusions or Inclusions.

- Exclusions: Exclude all products qualified by the entity filter in the rule action.
- Inclusions: Include all products qualified by the entity filter in the rule action.

To create offering procedures:

1. Click the Vlocity Offering Procedures tab in your org. If it is not visible, click **Vlocity Offering Procedures** in the App Launcher.
2. Click **New**.
    
    The Vlocity Offering Procedure Details page appears.
    
    ![The Vlocity Offering Procedure Details page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vlocityofferingprocedureexclusion.png)
3. In the **Offering Procedure Name** box, enter Exclusion.
4. Click **Save & New**.
5. In the **Offering Procedure Name** box, enter Inclusion.
6. Click **Save**.