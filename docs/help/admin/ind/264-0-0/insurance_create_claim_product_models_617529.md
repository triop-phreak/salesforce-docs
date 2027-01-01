---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 389d1759a238eb14df58c63172a1dfe7546e5c0918ff9fea46fe3152005200d5
title: Create Claim Product Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_claim_product_models_617529.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_product_models_617529.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69cc117a7589358a62a18136c4bdea1e6fa26600840bdbd92eb19bfa1e2ce102
description: A claim product model describes a claim that an insurance policyholder can file against an insurance policy.
products:
  - Insurance
release: "264"
---
# Create Claim Product Models

A claim product model describes a claim that an insurance policyholder can file against an insurance policy.

The structure defined by this product model is used by the [InsClaimService: createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5 "Use this service to create or update a claim.") service. The claim product model defines the structure of the input JSON used by this service to create and update a claim.

## Plan Your Claim Product Model

When you plan your claim product models, think of them in terms of claim types. Each claim type will define the structure of the claim and include a set of rules to handle that type of claim. Product modeling is part art and part science, so there is no one-size-fits-all structure to recommend. Instead, you can take several different approaches for any given claim type.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

These examples illustrate just a few valid configurations. Your actual business requirements may differ.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144943e61">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d144943e67">
              <p style="margin-bottom:0;">Example</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d144943e61 ">
              <p style="margin-bottom:0;">Unique claim product per root product</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d144943e67 ">
              <p>Homeowners, Renters, Personal Auto, and Watercraft claims can be
                structured and handled differently enough to warrant distinct root product
                and claim product definitions for each one. </p>
              <div>
                <a name="insurance_create_claim_product_models_617529__uuid-e93c4372-1690-4d7a-9e54-b008545158ec-en.png__d42e1288546a1310"><!-- --></a><img style="width:400px;" id="insurance_create_claim_product_models_617529__uuid-e93c4372-1690-4d7a-9e54-b008545158ec-en.png__d42e1288546a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_modeldiagram_1to1.png" alt="Diagram that shows unique claim product per root product">
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d144943e61 ">
              <p style="margin-bottom:0;">Single claim product for multiple root products</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d144943e67 ">
              <p>Personal Auto and Commercial Auto can be unique root products because
                of the different selling and rating processes inherent in these two lines of
                business. But the types of claims made for these root products can be
                similar enough to handle through a single Auto claim product. </p>
              <div>
                <a name="insurance_create_claim_product_models_617529__uuid-02ef610c-ea6f-0d2d-1136-ed106a67c794-en.png__d42e1288554a1310"><!-- --></a><img style="width:400px;" id="insurance_create_claim_product_models_617529__uuid-02ef610c-ea6f-0d2d-1136-ed106a67c794-en.png__d42e1288554a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_modeldiagram_1claim_manyroot.png" alt="Diagram that shows a single claim product for multiple root products">
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d144943e61 ">
              <p style="margin-bottom:0;">Multiple claim products for a single root product</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d144943e67 ">
              <p>You can sell an Identity Protection coverage under a Homeowners root
                product along with standard Dwelling and Contents coverages. But the claim
                handling structure and rules for claims made against the Identity Protection
                coverage are probably nothing like those used for Dwelling and Contents
                coverages. An Identity Protection claim product, distinct from a Homeowners
                claim product, is a way to segment the structure and rules for handling
                Identity Protection claims separately from standard Homeowners claims. </p>
              <div>
                <a name="insurance_create_claim_product_models_617529__uuid-c51c9108-8b50-2bab-8bd8-5b65b195dd67-en.png__d42e1288562a1310"><!-- --></a><img style="width:400px;" id="insurance_create_claim_product_models_617529__uuid-c51c9108-8b50-2bab-8bd8-5b65b195dd67-en.png__d42e1288562a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_modeldiagram_1root_manyclaim.png" alt="Diagram that shows multiple claim products for a single root product">
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## What's in a Claim Product

A claim product can include one or more claim injury specs and claim property specs. It also includes coverage specs—the same coverage specs attached to the insurance product model(s) that this claim product relates to.

Claim products, claim injury specs, and claim property specs are built using attributes, which can be the same attributes that root product specs and child product specs are built from, and attributes created specifically for claim products.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

Vlocity recommends that you add all the coverage specs to a claim product model that exists on the insurance product model(s) this claim product relates to.

A claim product can also include rules that define how a claim moves through state transitions (for example, from "new" to "open"), and how actions happen when a claim product is used by Vlocity at runtime to create or update a claim.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You'll create claim rules in the Underwriting Rules section of the Rules tab on your claim product models.

Despite the name on the UI, these are not underwriting rules. They're claim rules.

Here's an example of a basic structure of an Auto Claim Product model:

![Auto Claim Product model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_productmodel_234.png)

In this structure:

- The Claim Involved Vehicle spec is used at runtime for both the insured item (vehicle) on the policy that's involved in the claim, and for any third-party vehicles that are also part of the claim.
- The Injury spec is used to define the injuries that are incurred by any person on the claim.

Claim Property Specs are fairly straightforward in that if you're adding an involved property to a claim, it's sustained some damage, and that would be captured on the Claim Property Spec. On the other hand, if you're adding people to a claim, it’s less obvious if the Claim Product Model needs to be used.

Most of the characteristics about people are actually stored in Accounts and Contacts, so these don't need to be captured in the Claim Product Model. And you don’t need to capture the roles for a person associated with a claim. All the “person” details are stored on the claim directly through the Claim Participant.

Use of the Claim Product Model is necessary only when additional information needs to be captured about a person’s involvement in a specific claim, like if they have an injury as modeled in this P&C Auto Claim Product.

## Workflow for Claim Product Modeling

- **[Create Claim Involved Injury Specs and Claim Involved Property Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_involved_injury_specs_and_claim_involved_property_specs.htm&release=264.0.0&type=5)**  
    Claim injury specs and claim property specs are parts of a claim products.
- **[Create a Claim Product Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_claim_product_spec.htm&release=264.0.0&type=5)**  
    A claim product spec describes the people and property that are involved in a claim. It also includes the rules that are used to automate aspects of claim processing
- **[Create Claim Product Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_claim_product_rules_617684.htm&release=264.0.0&type=5)**  
    Rules on a claim product let you automate parts of creating a claim at runtime. For example, you can create rules that open claim coverages and set loss and expense reserves, or in some cases automatically pay and close the claim.