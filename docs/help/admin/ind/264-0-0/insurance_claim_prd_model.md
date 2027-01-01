---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26fa510d1425641a52c90a46ce19e4335241fe865232ca45cae078bbf28135af
title: Insurance Claim Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_prd_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_prd_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ee27e54eb5f454a603e2b6364c5dfdf67a27ada23dc1e666f522034bb75f802
description: Set up Insurance Claim products to manage different types of insurance claims, including those related to property damage or personal injury. This framework ensures efficient management of specific cases, such as auto and medical insurance claims. The framework benefits administrators by standardizing processes while accommodating diverse needs.
products:
  - Insurance
release: "264"
---
# Insurance Claim Products

Set up Insurance Claim products to manage different types of insurance claims, including those related to property damage or personal injury. This framework ensures efficient management of specific cases, such as auto and medical insurance claims. The framework benefits administrators by standardizing processes while accommodating diverse needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

Watch this video to learn how to model insurance claim products.

If you aren't able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Claims Product Modeling](https://salesforce.vidyard.com/watch/vdMX7FbddWaHFU67f5CahU).

Claim product models include claim damage specs, claim injury specs, and the same coverage specs used in your insurance product models. To create a claim product model, you start with a root product that includes these specifications:

- **Claim Damage Spec:** These describe the damage to an asset involved in the claim.
- **Claim Injury Spec:** These describe the injuries sustained by a person involved in the claim.

For example, in an auto claim, the Auto Claim product includes two child specifications:

- **Injury Spec:** These store details about any injuries and other personnel information needed during the claim processing.
- **Involved Vehicle Spec:** These store information about the damages to the vehicles involved in the incident.

You can reuse claim product specs across multiple claim product models, even across different lines of business. For example, you can create an involved property spec that models third-party damaged property. You can then use it on Auto, Watercraft, Motorcycle, and RV insurance claim products.

Claim product models include both standard and extended attributes. Administrators create standard attributes for Claims, Claim Damage Specs, and Claim Injury Specs during product modeling. They also create extended attributes for Claim Damage Specs and Claim Injury Specs. The product attribute scope is mapped to policy or policy coverage attributes, enabling admins to enforce policy limits such as deductibles. This scope provides additional data for processing the policy limit consumption. The claim product model is also where admins set up workflow rules to manage claims. Claim workflow rules use state transitions to automate straight-through processing by executing actions when rules are met.

While setting up a claim product model, admins can:

- Create a hierarchical product structure with a root product and child products, including claim, claim damage, and claim injury record types.
- Ensure proper system logic by setting the correct product specification type for each product type in the setup.
- Simplify attribute management by assigning attributes at the class level, enabling all products within a class to inherit them.
- Configure Product Attribute Scope (PAS) and Product Attribute Mapped Scope (PAMS) to manage consumption of policy limits effectively. This configuration is done at the policy product level for attributes such as deductibles, copays, coinsurance, and out-of-pocket maximums (OOPM).

This feature addresses the challenge of creating a flexible and extensible claims system that can handle different types of claims, such as those involving property damage or personal injury. It provides a structured way to define products and their attributes based on the specific needs of a claim, ensuring the system is adaptable for various use cases, including health insurance.