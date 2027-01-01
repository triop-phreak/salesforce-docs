---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13e8d0d18a75f8a74084283953c97f9535a033d1e39fe3aca89263b9414c7026
title: Auto Claims Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_claims_product_model_512978.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_product_model_512978.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b430a7acb6688605576a1bda005b794f5574e907a3b990247de432655b6d3d4
description: The auto claim business processes uses the Auto Claim product model when creating, updating, and adjudicating claims.
products:
  - Insurance
release: "264"
---
# Auto Claims Product Model

The auto claim business processes uses the Auto Claim product model when creating, updating, and adjudicating claims.

The auto claims business processes use the Auto Claim claim product model to structure the data in a claim.

![Illustrates the high-level auto claims model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_autoclaimproductmodel_diagram.png)

The Auto Claims product also includes [Claim Workflow Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_product_model_512978.htm&release=264.0.0&type=5 "The auto claim business processes uses the Auto Claim product model when creating, updating, and adjudicating claims.") that are important to the processing of claims.

Let's dig in!

## Involved Property Spec: Claim Involved Vehicle

The involved property spec attached to the claim product is:

- Name: **Claim Involved Vehicle**
- Code: **autoClaimInvolvedVehicle**

It contains attributes from the following attribute categories:

- Auto Vehicle
- Claim Item

The Claim Item attribute values are gathered by the Claim FNOL OmniScript.

## Claimant Spec

This spec describes people involved in the claim who suffered a loss and are seeking coverage for that loss.

The Claimant involved party spec has the following name and code:

- Name: **Claimant**
- Code: **claimClaimantPerson**

Claimant includes attributes from the following attribute categories:

- Claim Item
- Claim Party
- Person

Values for these attributes get collected by the Claim FNOL flow or are pulled from other objects, such as the Policies (Asset) object or the Account object. Some values for the Claimant may not be entered until later in the claims adjudication on the Claims Adjuster Workbench.

Each attribute is configured for this involved party spec on the right pane of this page. Click each attribute name to see its configuration on the right pane.

## Claim Participant Spec

This spec is used by claims to describe people involved in the claim who are participants in the claim, but not claimants who suffered a loss.

The Claim Participant claim injury spec has the following name and code:

- Name: Claim Participant
- Product Code: claimParticipantPerson

Claim Participant includes attributes from the following attribute categories:

- Claim Party
- Person

Values for these attributes get collected by the Claim FNOL flow. Some values for the Claim Participant may not be entered until later in the claims adjudication on the Claims Adjuster Workbench.

Each attribute is configured for this involved party spec on the right pane of this page. Click each attribute name to see its configuration on the right pane.

## Coverages

Coverage specs define the coverages that can be handled by this claim product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

All the coverage specs on the Auto Claims product model are the same as those on the [Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_510402.htm&release=264.0.0&type=5 "The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely Multi Auto and Commercial Auto.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367425e265">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367425e271">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367425e277">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e265 ">
              <p style="margin-bottom:0;">Collision</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e271 ">
              <p style="margin-bottom:0;">autoCollision</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e277 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Collision Deductible</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e265 ">
              <p style="margin-bottom:0;">Comprehensive</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e271 ">
              <p style="margin-bottom:0;">autoComp</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e277 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Comp Deductible</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e265 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e271 ">
              <p style="margin-bottom:0;">autoMedical</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e277 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Med Pay Person Limit</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e265 ">
              <p style="margin-bottom:0;">Uninsured Motorist</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e271 ">
              <p style="margin-bottom:0;">autoUM</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e277 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">UM Limit</samp> power attribute,
                configured as a <strong class="uicontrol">Picklist
                  Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e265 ">
              <p style="margin-bottom:0;">Rental Car</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e271 ">
              <p style="margin-bottom:0;">autoRental</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e277 ">
              <p>Contains the <samp class="parmname">Rental Limit</samp> power attribute
                with a <strong class="uicontrol">Currency</strong> value set to
                2000.</p>
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Number of Days</samp>
                power attribute with a <strong class="uicontrol">Number</strong> value set to
                30.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e265 ">
              <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e271 ">
              <p style="margin-bottom:0;">autoBIPD</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d367425e277 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">BIPD Limit</samp> power attribute,
                set up as a <strong class="uicontrol">Multivalue Picklist</strong> with a list
                of split-limit values.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Attributes

All the attributes used in the Auto claim product and the claim item spec, claim injury spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Auto Claim product model? Visit the \[claims attribute catalog\] and the [Auto Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_attribute_catalog.htm&release=264.0.0&type=5 "In this catalog, all attributes used for the Auto line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

For specific limit and deductible attributes that we use to describe policy terms, more information is defined:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type

Attributes that have these fields set are called power attributes. Power attributes are defined for policy terms so that the claims system can track them.

To learn more about power attributes, including when to use them and how to set them up, see [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").

The attribute's Value Data Type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

A common attribute configuration used in auto coverage specs is the split limit attribute. This attribute type is used when several policy terms need to be displayed and selected together by customers. But Vlocity needs to access and act on each attribute independently for rating, rules, and claims.

The Uninsured Motorist coverage contains a Limit attribute that's got a split limit.

![Illustrates the split limit attribute for the Uninsured Motorist coverage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autosplitlimitcoverage.png)

To configure this split limit attribute, we selected Multiselect Picklist for the Value Data Type and created a Value Decoder to help Vlocity work with the split limit attribute values.

![Illustrates the screen to configure a split limit attribute.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autosplitlimitattributeconfiguration.png)

## Claim Workflow Rules

In this Application Suite, Claim workflow rules (which are created in the Underwriting Rules section of the Rules tab on the root product spec) automate some of the tasks for creating a claim record at runtime. These rules tell the system to open claim coverages and open claim line items on those claim coverages.

The Auto Claim workflow rules use the Claim Processing state model. This state model includes the Vlocity Actions and states used by these rules.

Here's what the rules look like on the Rules tab in the product model:

![Illustrates the Rules tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/autoclaims_rules.png)

Let's take a look at each of these rules and what it does:

1. Open Collision Coverage First Party Vehicle
    
    If the in-force policy includes Collision coverage and one of the insured vehicles is damaged, this rule evaluates to true.
    
    When this rule evaluates to true, two things happen:
    
    - The Action specified opens a claim coverage against the Collision coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
2. New Policy
    
    Looks at the claim date and the policy effective date. If the claim is filed less than 60 days after the policy effective date, the rule evaluates to true.
    
    When the rule evaluates to true
    
    - The Action specified refers the claim to a claims adjuster.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
3. Open Property Damage Third Party
    
    Looks to see if a car (or other property) that's reported as damaged in the claim is or isn't an insured item on the in-force policy.
    
    When the rule evaluates to true (which actually means that the vehicle or property is not an insured item on the policy), two things happen:
    
    - The Action specified opens a claim coverage against the Bodily Injury & Property Damage coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
4. Open Bodily Injury Third Party Driver
    
    Looks at an involved party to determine if they were injured in the accident, and whether they are a claimant on the claim.
    
    When this rule evaluates to true (yes the person was injured but no they're not an insured party), two things happen:
    
    - The Action specified opens a claim coverage against the Bodily Injury & Property Damage coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
5. Open Rental Car Coverage
    
    Looks at whether the damaged vehicle that's insured by the in-force policy is driveable or not.
    
    When this rule evaluates to true (car's not driveable), two things happen:
    
    - The Action specified opens a claim coverage against the Rental Car coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
6. Open Med Pay Coverage
    
    Looks at whether the involved person is injured, and whether the involved person is a claimant on the claim.
    
    When this rule evaluates to true (the involved person is injured and a claimant), two things happen:
    
    - The Action specified opens a claim coverage against the Medical Payment coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.
7. Open Bodily Injury Third Party
    
    Looks to see how severely a claimant has been injured in the accident.
    
    When the rule evaluates to true (severity of the injury is moderate), two things happen
    
    - The Action specified opens a claim coverage against the Bodily Injury & Property Damage coverage.
    - The state transition specified moves this claim from Draft state to Adjuster Review State. This transition makes this claim available on the Adjuster Workbench.

The claim workflow rules set up on the Auto Claim product run near the end of the Auto claim FNOL OmniScript. After the claim record has been created and updated with information about the claim, the rules run and any that evaluate to true open claim coverages and create claim line items.

The OmniScript calls the InsClaimService:invokeProductRules service to run the rules.