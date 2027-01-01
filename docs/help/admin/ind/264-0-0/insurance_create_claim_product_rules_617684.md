---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2250b8e2fe7308e640f7e4c5bde8c88b5ce58ab6d08290317125e6c0dc474ad4
title: Create Claim Product Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_claim_product_rules_617684.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_product_rules_617684.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b53cb689ef03f3eb087b292ab0d8dfc577b6c8d3d0a627eb313b31fd0eebab3d
description: Rules on a claim product let you automate parts of creating a claim at runtime. For example, you can create rules that open claim coverages and set loss and expense reserves, or in some cases automatically pay and close the claim.
products:
  - Insurance
release: "264"
---
# Create Claim Product Rules

Rules on a claim product let you automate parts of creating a claim at runtime. For example, you can create rules that open claim coverages and set loss and expense reserves, or in some cases automatically pay and close the claim.

Before You Begin

- Create a state model that you'll use for claims.
- Create Vlocity Actions for claims.
- Create Integration Procedures that the Actions will call to do things like open specific claim coverages and set reserves and create claim line items.

Claim product rules also change the state of a claim, using state transitions defined in a state model. For example, when a rule opens a coverage on a claim, it can change the state of the claim from Draft to Adjuster Review.

You specify Vlocity Actions in rules to open claim coverages, add payment details to an open coverage, and issue automated payments if business rules allow. The Vlocity Actions call Integration Procedures that handle these tasks. In turn, the Integration Procedures call InsClaimCoverageService:createUpdateCoverage to open the coverage and set reserves. In an auto-payment scenario, the Integration Procedures would additionally call the InsClaimItemService: add and InsClaimItemService: invokeInitiatePaymentIP services.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You'll use the **Underwriting Rules** area on the **Rules** tab to create claim product rules.

1. Go to the **Rules** tab on your claim product and click **Add Underwriting Rule**.
2. (Required) Enter a unique **Name** for the underwriting rule.
3. (Required) In **Applicable Type**, choose **InsuranceClaim\_\_c**.
4. (Required) In **Transition Name**, choose the transition that you want to happen if this rule evaluates to true.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    The most common transition you'll use will be **Draft > Adjuster Review** or something similar that moves a claim to adjuster review status.
5. (Optional) In **Action**, choose the Vlocity Action you want to be triggered if this rule evaluates to true.
6. (Optional) Enter an **Expression** to be evaluated.
7. (Optional) Enter a **Message** to display if this rule evaluates to true.
8. Select **Active** to activate this rule.
9. (Optional) Click the bubble icon next to the Active checkbox and enter internal notes about this rule.