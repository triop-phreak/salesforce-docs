---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91f67eb03ce30151189103e3219ceb6c6d4d342e5d02266c96b75343f1b69674
title: Learn About Claims Management for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_learn_about_claims_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96a0f0a7e8390f95e5fb5de88a69cacaa39b26b704bf8476b1da80a56f0ee558
description: Set up claim products and create dynamic first notice of loss intake flows for your users. Give claims adjusters a cohesive view of claims and financial data so they can efficiently assess and adjudicate claims. Establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.
products:
  - Insurance
release: "264"
---
# Learn About Claims Management for Insurance

Set up claim products and create dynamic first notice of loss intake flows for your users. Give claims adjusters a cohesive view of claims and financial data so they can efficiently assess and adjudicate claims. Establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.

- [Claims Configuration Checklist](https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5)
- [Claim Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5)
- [First Notice of Loss Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5)
- [Claims Administration](https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5)
- [Claims Services](https://help.salesforce.com/s/articleView?id=ind.insurance_learn_about_claims_mgmt.htm&release=264.0.0&type=5)

## Claims Configuration Checklist

Administrators and developers configure the products and tools used by claims team members.

1. Create claim injury specs and claim property specs.
2. Create claim coverage specs and configure the payment detail form for each coverage spec.
3. Create claim products.
4. Create first notice of loss (FNOL) flows.
5. Set up the Adjuster Workbench by configuring views of claim details, configuring payment actions based on claim status, and more.
6. Configure the Insurance History Lightning web component (LWC) and add the History tab to claim records.
7. Create a payment authorization workflow.

## Claim Product Models

Claim product models include involved property specs, involved injury specs, and the same coverage specs used in your insurance product models. You can reuse claim product specs across multiple claim product models, even across different lines of business. For example, you can create an involved property spec that models third-party damaged property. You can then use it on Auto, Watercraft, Motorcycle, and RV insurance claim products.

Claim product models also include attributes. As part of the product modeling process, administrators create attributes that describe the coverages to add to insurance products and claims products. Enforce policy terms such as limits and deductibles by using power attributes, a special kind of attribute with extra metadata.

Track individual occurrence-based policy terms, such as per claim and per person limits on an auto claim. Also track aggregate policy terms across multiple claims, such as when a policyholder has met their policy deductible on a pet insurance policy.

Claim product models can also include claim product rules.

## First Notice of Loss Flow

The First Notice of Loss (FNOL) flow is usually an OmniScript that a policyholder, broker, or agent interacts with when they first need to file a claim.

The FNOL flow takes in data, creates a claim record, and updates the claim record with additional data about the loss. It can also take documents like police reports and accident photos.

Rules you created on the claim product can be run at the end of the FNOL flow. At runtime, these rules can automate actions and transitions, such as opening claim coverages and creating claim line items on those claim coverages, and moving a claim record from Draft to Adjuster Review.

## Claims Administration

After the FNOL flow creates the claim record, and the corresponding product rules on the claim record have run, the claims adjuster takes over administering the claim. From the **Adjuster Workbench**, claims adjusters monitor claim activity and recovery efforts. They also take care of business, from managing reserves, to adding loss and expense line items, to issuing payments.

A **Claim History** timeline shows claim activity in a single, chronological feed that's easy to scan and drill into. Everyone on the claims team can see essential activity at a glance and expand content like notes and emails to dive into more detail.

![View your claims history.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_historyclean.png)

Accelerate productivity with automation tools.

- Configure **Omni-Channel** to route claims to the best-fit person on your team.
- Create **action plans** that assign tasks and deadlines to claim team members based on their role.
- Use a **payment authorization workflow** to establish financial controls and automatically route requests for financial approval to the appropriate supervisors and managers.

## Claims Services

Claims services retrieve data from the system, write data to the Claim object, and complete other tasks at runtime in claims flows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321170e202">
              <p style="margin-bottom:0;">Class</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321170e208">
              <p style="margin-bottom:0;">Method</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e202 ">
              <p style="margin-bottom:0;">InsClaimService</p>
            </td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e208 ">
              <p>createUpdateClaim</p>
              <p>createUpdateClaimRecoveries</p>
              <p>getClaimRecoveries</p>
              <p>getRuleLogs</p>
              <p>invokeProductRules</p>
              <p>invokeRules</p>
              <p style="margin-bottom:0;">verifyCoverage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e202 ">
              <p style="margin-bottom:0;">InsClaimItemService</p>
            </td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e208 ">
              <p>add</p>
              <p>calculateCoverages</p>
              <p>cancelPayments</p>
              <p>claimCoverageValuation</p>
              <p>createPayments</p>
              <p>delete</p>
              <p>getClaimItems</p>
              <p>getClaimLineItemFields</p>
              <p>getCoverages</p>
              <p>getInsuranceCodes</p>
              <p>getInvolvedItems</p>
              <p>getPartyContacts</p>
              <p>getPayees</p>
              <p>invokeInitiatePaymentIP</p>
              <p>saveInvolvedItem</p>
              <p style="margin-bottom:0;">update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e202 ">
              <p style="margin-bottom:0;">InsClaimCoverageService</p>
            </td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e208 ">
              <p>createUpdateCoverage</p>
              <p style="margin-bottom:0;">invokeProductRules</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e202 ">
              <p style="margin-bottom:0;">InsClaimRecoveryService</p>
            </td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e208 ">
              <p>getRecoveries</p>
              <p style="margin-bottom:0;">save</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e202 ">
              <p style="margin-bottom:0;">InsPolicyService</p>
            </td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e208 ">
              <p style="margin-bottom:0;">createPolicyTerms</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e202 ">
              <p style="margin-bottom:0;">InsPolicyTermsService</p>
            </td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d321170e208 ">
              <p>getCurrentStanding</p>
              <p style="margin-bottom:0;">process</p>
            </td>

          </tr>
        </tbody>
      </table>