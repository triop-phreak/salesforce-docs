---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 300871d617af61aaf218c54682a39fb98369b1ffb1c2ee2bb12411de9fe6882e
title: Policy Terms as Power Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_terms_as_power_attributes_617749.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b920f280b78b17ce92f0c6a50241e8b1b6ed0864516bce78ceb23e6edd232712
description: Enforce policy terms such as limits and deductibles by using power attributes. The "power" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.
products:
  - Insurance
release: "264"
---
# Policy Terms as Power Attributes

Enforce policy terms such as limits and deductibles by using power attributes. The "power" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.

The best way to describe how you can use power attributes to track policy terms through the life of an insurance policy is to show some examples. Let's walk through the configuration of limit and deductible policy terms on an automobile insurance product. Then we can look at sample models of other insurance products.

## Power Attributes on the Attribute Designer

To start using power attributes, create limits and deductibles as product attributes in the Vlocity Attribute Designer. Turn these attributes into power attributes by configuring extra metadata for them.

To get all the attributes needed for an auto insurance product, we create a bunch of limit attributes and deductible attributes. Later, we add these attributes to child specs.

Example: You can set up a Collision Deductible attribute that you add directly to the Collision Coverage Spec.

![Collision Deductible attribute with power attribute metadata highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_deductible_800.png)

The power attribute metadata that we set up in this example are:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type
- Benefit Type
- Duration Type

To learn more about how to set up power attributes, see [Product Attributes in Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_product_attributes_in_product_specs.htm&release=264.0.0&type=5 "Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.").

## Split Limit Attribute Configuration on Child Specs

Split limit attributes are a flexible configuration option commonly used on auto insurance products. When you split a limit, you separate it into component parts, such as a bodily injury limit per person, a bodily injury limit per claim, and a property damage limit per claim.

For example, this Auto Bodily Injury Property Damage (BIPD) limit is a split limit attribute. It isn’t a power attribute. It's a regular attribute that doesn't have any power attribute metadata defined.

![Sample BIPD limit attribute without any power attribute metadata](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_bipd_800.png)

But at the coverage spec level, the Auto BIPD attribute has a split limit and is composed of three power attribute subcomponents:

- Bodily Injury (BI) Person Limit (Code=autoBILimClmCov)
    
    ![Sample Bodily Injury Person Limit power attribute with Code and Applicable Item highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_bipersonlimit_800.png)
    
    In this power attribute subcomponent, Attribute Scope = Claim Coverage.
- Bodily Injury (BI) Claim Limit (Code=autoBILimClm)
    
    ![Sample Bodily Injury Claim Limit power attribute with Code and Applicable Item highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_bilimit_800.png)
    
    In this power attribute subcomponent, Attribute Scope = Claim, which distinguishes it from the BI Person Limit power attribute subcomponent.
- Property Damage (PD) Claim Limit (Code=autoPDLimClm)
    
    ![Sample Property Damage Claim Limit power attribute with Code and Applicable Item highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_pdlimit_800.png)

Each power attribute subcomponent has all the power attribute metadata defined.

Use **Applicable Item** to specify whether a power attribute subcomponent applies to a Person or Property.

Take note of the Codes for the subcomponents (autoBILimClmCov, autoBILimClm, and autoPDLimClm). These three power attribute subcomponents make up the larger Auto Bodily Injury Property Damage (BIPD) split limit attribute. We reference the Codes when we associate the split limit attribute to the Bodily Injury & Property Damage coverage spec later.

![Subcomponent codes highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_splitlimitattribute_800.png)

We configure the split limit attribute directly on the Bodily Injury & Property Damage coverage spec. To create the power attribute subcomponents of the split limit attribute:

1. We add the Auto BIPD attribute to the coverage spec.
2. When configuring the attribute, in Value Data Type, we select Multivalue Picklist. That's the only setting that can accept split limit values.
3. In Value Decoder, we enter Code values for power attribute subcomponents that make up the Auto BIPD attribute. We include the slash (/) separator character between the values, in the same way that we format split limit values:
    
    autoBILimClmCov/autoBILimClm/autoPDLimClm
4. We enter the list of split limit values to make available to users when they buy insurance products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can configure limits for bodily injury and property damage in various ways. For example, to enforce a combined single limit, you can configure it as a Claim scope directly on the Bodily Injury & Property Damage coverage spec as described in [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").

## Policy Terms on Quotes and Policies

Your power attribute configuration pays off when quotes and policies reflect exactly the right options and terms. The coverages, limits, and deductibles available on quotes and policies come directly from your power attributes and split limit attributes.

On this quote, the customer can choose from the split limit values in the Bodily Injury & Property Damage attribute that you set up.

![Bodily Injury & Property Damage split limit values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_quote_800.png)

When the customer buys the policy, the power attributes and split limit attributes appear on the policy record. On this policy record, you can see the Bodily Injury & Property Damage split limit attribute. The Comprehensive and Collision deductibles that you see here are also power attributes.

![Policy with power attributes highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattributes_policy_800.png)

## Policy Terms Standing

When a customer files a claim against a policy and starts using policy terms, power attributes work together with services behind the scenes. They make it possible for claim team members to track how much of the policyholder’s deductible or limit is consumed.

Insurance starts to show policy terms standings as soon as:

- A customer creates a claim for power attributes that are configured on the root product.
- A customer creates a claim coverage for power attributes that are configured on coverage specs.

The policy terms start to get tracked as pending or used as reserves are set and payment details are entered and paid.The Policy Terms Standing panel calls the `InsPolicyTermsService: getCurrentStandings` service. This service gets the latest data for applicable policy terms across policy versions within the configured duration of the power attribute, for example the policy term or calendar year. The extra metadata set up for power attributes lets these services track in real time the accumulation of any policy terms that are used on claims.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note To track term standings across mid-term adjustment policy versions, ensure that the Insurance Policy Participant record is created with Account or Contact. Either of the field must be populated on the Insurance Policy Participant record.

**Claim View**

The Policy Terms Standing on a claim record page shows all the policy terms (for example, limits and deductibles) on the root policy level to which the claim is associated. Additionally, the policy terms on the policy coverage level are shown for any claim coverage that is open on the claim. This view doesn’t support additional grouping of policy terms.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Use the **Vlocity Policy Terms Standing** LWC to configure policy terms standings on the **Insurance Claim** record page

![Policy Terms Standing on a claim record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policytermsstanding_claims.png)

**Policy View**

The Policy Terms Standing on a policy record page shows all the policy terms (for example, limits and deductibles) on the root policy. After you select an insured policy participant or policy asset from the Insured dropdown, the remaining policy coverage level terms are grouped by and sorted by policy coverage.

![Policy Terms Standing on a policy record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policytermsstandingnew.png)

**Policy Details**: Displays terms standing at the policy level and policy coverage level without any participantId or assetId.

**Coverage Details**: Displays the list of participants or assets associated with the selected policy and retrieves the current standings for the selected insuredId at the coverage level. Expand a coverage to show the term standings associated with it.

To learn how administrators can configure the policy terms standing on an insurance policy record page, see [Configure the Policy Terms Standing](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_policy_terms_standing.htm&release=264.0.0&type=5 "Configure the Policy Terms Standing card for the Insurance Policy Record page to view the filtered policy terms data based on Insurance Policy Participant and group the data based on policy coverage level.").

## Policy Example: Policy Terms Tracked Across Policy Versions

Consider the mid-term adjustments and payments that commonly occur throughout the life of a policy, and how the accumulation of policy terms applies across policy versions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:bottom;">
              <p style="margin-bottom:0;">
                <strong>Sample Event Timeline</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;">
              <p style="margin-bottom:0;">
                <strong>Policy Terms Standing</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <p style="margin-bottom:0;">
                <strong>Policy Version</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <p style="margin-bottom:0;">
                <strong>Limit</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <strong>Accumulation</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:bottom;">
              <strong>Limit Remaining</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">
                <strong>1. Policy creation</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">
              <p style="margin-bottom:0;">
                <strong>2. Mid-term adjustment</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 2</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">
              <p style="margin-bottom:0;">
                <strong>3. Payment of $1,000</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 2</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="3" style="vertical-align:top;">
              <p style="margin-bottom:0;">
                <strong>4. Mid-term adjustment increases limit</strong>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 2</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,000</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Version 3</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$2,500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,500</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$1,000</p>
            </td>

          </tr>
        </tbody>
      </table>

1. **Policy creation**
    
    Policy Version 1 is created and accumulates $500 against a $2,000 limit. This leaves $1,500 of the limit remaining.
2. **Mid-term adjustment**
    
    A mid-term adjustment results in the creation of Policy Version 2. The $500 already accumulated against the limit is reflected in Policy Terms Standing for Version 2, and $1,500 of the limit still remains on both Version 1 and Version 2.
3. **Payment of $1,000**
    
    Financial activity that affects Version 1 also affects Version 2, and vice versa. For example, a $1,000 payment on Version 2 results in a $1,500 accumulation against the $2,000 limit in both Version 1 and Version 2. This leaves $500 of the limit remaining on both versions.
4. **Mid-term adjustment increases limit**
    
    A mid-term adjustment changes the limit to $2,500 and results in the creation of Policy Version 3. The $1,500 already accumulated against the limit is reflected in Policy Terms Standing for Versions 1, 2, and 3. Versions 1 and 2 show $500 of the limit remaining, and Version 3 shows $1,000 of the limit remaining.
    
    Financial activity that affects one version also affects the other versions. For example, activity that affects Version 3 also affects Versions 1 and 2, and activity that affects Version 2 also affects Versions 1 and 3. If a user attempts to make a $600 payment on Version 1 or Version 2, it exceeds the $500 limit remaining. But a $600 payment on Version 3 falls within the $1,000 limit remaining.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note To track term standings across mid-term adjustment policy versions, ensure that the Insurance Policy Participant record is created with Account or Contact. Either of the field must be populated on the Insurance Policy Participant record.

In this example of applying a deductible to a loss payment detail, a user enters a Claim Amount value of $2,000 for a Collision Coverage. The system:

1. Finds the deductible that applies to this loss ($500).
    
    The system calculates that a $500 deductible applies because the Deductible power attribute is configured with Applicable Action equal to ClaimLineItemAmountEntered.
2. Calculates the adjustment to the claim amount ($2,000-$500).
3. Enters the Adjustment Amount ($1,500) and the Adjustment Reason (Deductible).
4. Tracks the consumption of the policy term, which is reflected in the Policy Terms Standing panel.

![New loss item with claim and adjusted amounts highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_onalossitem_800.png)

In the Policy Terms Standing panel, the green bar under **Collision Deductible - Ernie Newton (2010 BMW) - ($500)** shows that the full $500 deductible has been consumed. The **Collision Deductible - Ernie Newton (2010 BMW) - ($500)** label is constructed by stringing together attribute override name + claimant + involved item.

![Claim with Policy Terms Standing that shows deductible consumption](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_deductibleconsumtpion_238_800.png)

Next, we make a payment for the injury to Sally Bryant. This process is handled by the Bodily Injury & Property Damage coverage spec. Here we use the split limit attribute that we previously configured on this coverage spec. Because this payment is for an injury to Sally Bryant, the power attributes that apply are the ones with Applicable Item equal to **Person**.

When the payment is made (that is, when the Pay button is clicked), the consumption of these policy terms is tracked:

- BI Person Limit, which applies per claim coverage.
- BI Claim Limit, which applies per claim.

These limits are reflected in the Policy Terms Standing panel.

![Claim with Policy Terms Standing that show limit consumption](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_limitconsumption_238_800.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Dark blue bars indicate pending financials, which are loss reserve amount or payment details that haven't been paid yet, whichever is greater.

Green bars indicate amounts that have been consumed.

## Product Example: Per Claim Occurrence (Auto)

To understand the variety of ways you can configure an insurance product, consider some valid combinations of product, class, and scope. Let's look at an example of another auto insurance product.

To illustrate the concept of underlying power attribute structures, this example shows a Bodily Injury & Property Damage coverage spec with a combined single limit for all payments to third parties. A combined single limit applies regardless of whether a payment is for injuries or property damage. This type of limit differs from the split limit attribute scenario described in [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy."). In that scenario, separate injury and property damage subcomponents of a Bodily Injury & Property Damage coverage spec each have their own limits.

For a split limit attribute, the Applicable Item setting is used to specify whether an attribute applies to either a **Person** (for Bodily Injury) or **Property** (for Property Damage). For a combined single limit, the limit doesn't need to be split into subcomponents to handle the claim, so we use the Applicable Item value of **Any**.

To learn more about the Applicable Actions setting that's mentioned in all these examples, see [Product Attributes in Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_product_attributes_in_product_specs.htm&release=264.0.0&type=5 "Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e967">
              <p style="margin-bottom:0;">Auto Root Product</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Auto Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327401286"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327401286"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491101928"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491101928"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Auto Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">None</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e967 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e1090">
              <p style="margin-bottom:0;">Collision Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Collision Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3306536654802570"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3306536654802570"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818503212"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818503212"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Collision Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">Deductible applied every time a Collision coverage is opened on a claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">Deductible</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1090 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e1213">
              <p style="margin-bottom:0;">Comprehensive Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Comprehensive Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33011439145904496"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33011439145904496"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073309605138"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073309605138"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Comprehensive Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">Deductible applied every time a Comprehensive coverage is opened on a claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">Deductible</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1213 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e1336">
              <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Bodily Injury &amp; Property Damage Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33016341637006422"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33016341637006422"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975800707064"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975800707064"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bodily Injury &amp; Property Damage Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">Combined single limit for all payments to third parties, regardless of whether a payment is for injuries or property damage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1336 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

          </tr>
        </tbody>
      </table>

## Product Example: Per Claim Occurrence (Property)

This example shows one way to configure power attributes for a property product. Remember, it's one of many possible design options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e1468">
              <p style="margin-bottom:0;">Property Root Product</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327439500"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327439500"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491159249"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491159249"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">Claim deductible for a property claim regardless of which coverages are being claimed</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">Deductible</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1468 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e1591">
              <p style="margin-bottom:0;">Dwelling Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dwelling Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818598747"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818598747"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3309804982318496"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3309804982318496"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Dwelling Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">Claim limit for Dwelling Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1591 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e1716">
              <p style="margin-bottom:0;">Contents Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Contents Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073309757994"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073309757994"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33014707473477743"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33014707473477743"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">
                <em>Benefit Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Contents Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim limit for Contents Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Contents Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim sublimit for Guns*</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Guns</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Contents Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim sublimit for Furs*</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Furs</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Contents Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim sublimit for Jewelry*</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">Jewelry</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Contents Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1716 ">

            </td>

            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d149853e1716 ">
              <p style="margin-bottom:0;">* Payment towards a sublimit also accumulates towards the parent Contents Coverage.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d149853e1997">
              <p style="margin-bottom:0;">Other Structures Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Other Structures Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975800917241"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975800917241"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33019609964636990"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33019609964636990"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Other Structures Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">Claim limit for Other Structures</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e1997 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

          </tr>
        </tbody>
      </table>

## Product Example: Policy Accumulation (Example 1)

So far, we’ve looked at examples of policy structures with per claim occurrences that are typical of auto and property products that cover unexpected and (hopefully) infrequent losses. These next examples involve policy structures that anticipate a certain claim volume during the policy lifecycle. We analyze a couple of different ways to configure power attributes for this scenario.

In this example, we centralize insured obligation concepts at the root product level, which means that they apply to all coverages. We also enforce limits at the coverage level.

- We have a policy-level deductible that must be met before insurance pays any claims. After the policy deductible has been met, a copay must be paid on every claim, up until the insured has reached an out-of-pocket maximum. After the out-of-pocket maximum is met, the policyholder doesn’t owe any more money on claims for the duration of the term.
- We have currency and count limits on different coverage specs.

With policy accumulation terms, the concept of duration applies. A **Policy Term** Duration Type means that utilization accumulates from the effective date to the expiration date of the insurance policy. You can use **Calendar Year** instead to have utilization accumulate from January 1 through December 31, and reset each January 1. To learn more about the Duration Type setting, see [Product Attributes in Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_product_attributes_in_product_specs.htm&release=264.0.0&type=5 "Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.").

Here are some guidelines for valid combinations of Attribute Class and Applicable Actions:

- Deductible, Copay, Coinsurance, and Out of Pocket Max attribute classes always use the ClaimLineItemClaimedAmountEntered applicable action because you're trying to determine how much of that insured obligation amount to apply when entering a claimed amount. You can also use Limit - Currency with the ClaimLineItemClaimedAmountEntered applicable action if you want to set Adjusted Amount to the value of the limit when entering a claimed amount.
- Limit - Currency, Limit - Claim Line Item Unit Count, and Limit - Scope Count attribute classes use the PaymentAttempted applicable action, but can also use ReserveAdjustmentAttempted to enforce limit-checking on Reserves.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e2184">
              <p style="margin-bottom:0;">Pet/Medical/Accident/Critical Illness Root Product</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Pet/Medical/Accident/Critical Illness Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327482268"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327482268"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491223401"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491223401"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pet/Medical/Accident/Critical Illness Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Policy deductible that must be met before insurance will pay</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Deductible</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pet/Medical/Accident/Critical Illness Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Per claim copay that must be met up until the insured reaches the out of pocket maximum</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Copay</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pet/Medical/Accident/Critical Illness Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Out of pocket maximum that must be met before the copay no longer applies to the insured for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Out of Pocket Max</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2184 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e2410">
              <p style="margin-bottom:0;">Inpatient Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Inpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818705667"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818705667"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3309804982446800"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3309804982446800"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Inpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">Policy limit for Inpatient Coverage accumulated across all Claims for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2410 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e2550">
              <p style="margin-bottom:0;">Outpatient Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Outpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073309929066"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073309929066"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33014707473670199"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33014707473670199"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">Policy limit for Outpatient Coverage accumulated across all Claims for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2550 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e2690">
              <p style="margin-bottom:0;">Lab Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Lab Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975801152465"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975801152465"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33019609964893598"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33019609964893598"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lab Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">Policy limit for number of Lab Procedures that can be claimed across all Claims for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">Limit - Claim Line Item Unit Count</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2690 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
        </tbody>
      </table>

## Product Example: Policy Accumulation (Example 2)

In this example of policy accumulation terms, we decentralize insured obligation concepts down to the coverage level. This means that each coverage has its own insured obligation construct such as a copay on one coverage spec and coinsurance on a different coverage spec. We also enforce limits at the coverage level and add the concept of subcoverage limits by using Benefit Types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e2839">
              <p style="margin-bottom:0;">Pet/Medical/Accident/Critical Illness Root Product</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Pet/Medical/Accident/Critical Illness Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327529530"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3303268327529530"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491294294"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3304902491294294"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pet/Medical/Accident/Critical Illness Root Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">Policy deductible that must be met before insurance will pay</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">Deductible</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">Policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2839 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e2979">
              <p style="margin-bottom:0;">Inpatient Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Inpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818823822"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3308170818823822"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3309804982588586"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm3309804982588586"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Inpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Policy limit for Inpatient Coverage accumulated across all Claims for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Inpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Copay for every Inpatient Claim Coverage opened on a claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Copay</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e2979 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="vertical-align:top;" id="d149853e3162">
              <p style="margin-bottom:0;">Outpatient Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Outpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073310118114"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33013073310118114"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33014707473882878"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33014707473882878"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Policy limit for Outpatient Coverage accumulated across all Claims for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Outpatient Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Coinsurance for every Outpatient Claim Coverage opened on a claim</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Coinsurance</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">ClaimLineItemAmountEntered</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3162 ">
              <p style="margin-bottom:0;">—</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
          <col style="width:12.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="8" style="vertical-align:top;" id="d149853e3348">
              <p style="margin-bottom:0;">Lab Coverage Spec</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Lab Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">
                <em>Power Attribute</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">
                <em>Attribute Class</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975801412406"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33017975801412406"><!-- --></a>
                <em>Attribute Scope</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">
                <em>Applicable Actions</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;" id="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33019609965177170"><a name="insurance_policy_terms_as_power_attributes_617749__uuid-fcf56138-2176-f5e8-61c0-5cc89b4b3c4d_para-idm33019609965177170"><!-- --></a>
                <em>Applicable Item</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">
                <em>Benefit Type</em>
              </p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">
                <em>Duration Type</em>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lab Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy limit for Lab Coverage accumulated across all claims for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Limit - Currency</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lab Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Limit on the number of times a specific lab procedure can be claimed for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Limit - Claim Line Item Unit Count</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Procedure 1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lab Coverage Spec" class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Limit on the number of times a specific lab procedure can be claimed for the duration of the policy</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Limit - Claim Line Item Unit Count</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">PaymentAttempted</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Any</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Procedure 2</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149853e3348 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Configure the Policy Terms Standing](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_policy_terms_standing.htm&release=264.0.0&type=5)**  
    Configure the Policy Terms Standing card for the Insurance Policy Record page to view the filtered policy terms data based on Insurance Policy Participant and group the data based on policy coverage level.