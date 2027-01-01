---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a652204da56dafd7d1056421ee0ae2f2b2a8ecb7b4186bc8d3200c99ddf2e41a
title: Multi Auto Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_auto_product_model_510425.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_product_model_510425.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a011424ccf99a0e3e99996b558a1f7c9a8b25fc44b19265ec5c3a39cb036dbc
description: The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.
products:
  - Insurance
release: "264"
---
# Multi Auto Product Model

The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.

The following sections catalog the components of the Multi Auto product model.

## Insured Item: Vehicle

The Insured Item Spec is the spec for vehicles to be insured. It's named:

- Name: **Vehicle**
- Product Code: **autoVehicle**

It contains attributes that apply to a vehicle, all in the Auto Vehicle attribute category.

Values for these attributes get collected from the end customer who's shopping for insurance. Vlocity Insurance uses many of these attributes to help rate (price) the Multi Auto product.

Each attribute is configured for this insured item spec on the right pane of this page. Click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

![Illustrates the attributes in the autoVehicle insured item spec.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/autoinsureditemspec.png)

## Insured Party: Driver

The insured party spec represents drivers for an auto insurance product. It's a child of the Insured Item spec. It's named:

- Name: **Auto Driver**
- Code: **autoDriver**

It contains attributes, all from the Auto Driver attribute category.

Values for these attributes get collected from the end customer who's shopping for insurance. Vlocity Insurance uses many of these attributes to help rate (price) the Multi Auto product.

Each attribute is configured for this insured party spec on the right pane of this page. Click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

To learn more about insured party specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Coverages

Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

The auto product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e157">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e163">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e169">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e157 ">
              <p style="margin-bottom:0;">Collision</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e163 ">
              <p style="margin-bottom:0;">autoCollision</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e169 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Collision Deductible</samp> power attribute, configured with <strong class="uicontrol">Currency Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e157 ">
              <p style="margin-bottom:0;">Comprehensive</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e163 ">
              <p style="margin-bottom:0;">autoComp</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e169 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Comp Deductible</samp> power attribute, configured with <strong class="uicontrol">Currency Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e157 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e163 ">
              <p style="margin-bottom:0;">autoMedical</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e169 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Med Pay Person Limit</samp> power attribute, configured with <strong class="uicontrol">Currency Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e157 ">
              <p style="margin-bottom:0;">Uninsured Motorist</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e163 ">
              <p style="margin-bottom:0;">autoUM</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e169 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">UM Limit</samp> power attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e157 ">
              <p style="margin-bottom:0;">Rental Car</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e163 ">
              <p style="margin-bottom:0;">autoRental</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e169 ">
              <p>Contains the <samp class="parmname">Rental Limit</samp> power attribute with a <strong class="uicontrol">Currency</strong> value set to 2000.</p>
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Number of Days</samp> power attribute with a <strong class="uicontrol">Number</strong> value set to 30.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e157 ">
              <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e163 ">
              <p style="margin-bottom:0;">autoBIPD</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e169 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">BIPD Limit</samp> power attribute, set up as a <strong class="uicontrol">Multivalue Picklist</strong> with a list of split-limit values.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Multi Auto Root Product

The root product spec is the container for the Multi Auto product model. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

The Auto Driver insured party spec is a child of the Vehicle insured item spec, which makes Auto Driver a grandchild of the Multi Auto root product. This hierarchy creates a parent > children > grandchildren product structure. When the Multi Auto product is rated out for quoting and a policy gets issued, multiple drivers can be associated with one vehicle. The driver records are stored only once, despite being associated with multiple vehicles.

The Multi Auto root product contains a number of coverages, all of which are associated with the Vehicle insured item as a parent insured item. This structure makes Multi Auto a multi-instance product model. This means that whenever a quote is rated out for this product, each vehicle in the quote can have its own different levels of coverage.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

All the attributes used in the Auto insurance product and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Multi Auto product model? Visit the [Auto Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_attribute_catalog.htm&release=264.0.0&type=5 "In this catalog, all attributes used for the Auto line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

![Illustrates the Attribute Designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoattributedesigner.png)

For specific limit and deductible attributes that we use to describe policy terms, more information is defined:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type

Attributes that have these fields set are called power attributes. Power attributes defined for policy terms so that the claims system can track them.

![Illustrates fields in power attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_powerattribute_bipd.png)

To learn more about power attributes, including when to use them and how to set them up, see [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").

The attribute's Value Data Type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

For example, this attribute configuration comes from the Comprehensive coverage spec:

![Illustrates the attribute configuration for the Comprehensive coverage spec.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autoattributeconfigdropdown.png)

A common attribute configuration used in the Auto product is the split limit attribute. This attribute type is used when several policy terms need to be displayed and selected together by customers. But Vlocity needs to access and act on each attribute independently for rating, rules, and claims.

The Uninsured Motorist coverage contains a Limit attribute that's got a split limit.

![Illustrates the split limit attribute for the Uninsured Motorist coverage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autosplitlimitcoverage.png)

To configure this split limit attribute, we selected Multiselect Picklist for the Value Data Type and created a Value Decoder to help Vlocity work with the split limit attribute values.

![Illustrates the screen to configure a split limit attribute.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/autosplitlimitattributeconfiguration.png)

## Rules

The Multi Auto product includes a number of rules.

## Eligibility Rules

The Multi Auto product model does not include any Eligibility Rules. If you want to create eligibility rules for your auto product models, see [Create Product Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_product_eligibility_rules_607661.htm&release=264.0.0&type=5 "Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.") to learn how.

## Workflow (Underwriting) Rules

Multi Auto includes several workflow (underwriting) rules. These get run towards the end of the quoting process by the InsQuoteService:invokeProductRules service. This service is called by an integration procedure in the Auto quote OmniScript and by the Lightning Web Component in the Quote UI.

Workflow (underwriting) rules are created on the insurance root product spec, on the Rules tab.

Here are the workflow rules we created on Multi Auto:

![Illustrates the workflow rules on Multi Auto.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/exp_underwritingrules.png)

You can modify these, delete those you don't want to use, and/or add your own.

## Optional Coverage Rules

The Multi Auto product does not include any optional coverage rules.

To learn how to create your own optional coverage rules, see [Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules.htm&release=264.0.0&type=5 "Several types of rules apply to optional coverages on Insurance and Health products. Set rules up based on eligibility for optional coverage, whether optional coverages are required or selected by default, and valid combinations of optional coverages.").

## Attribute Rules

The Multi Auto product includes the following attribute rules:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e607">
              <p style="margin-bottom:0;">Attribute with Rule</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e613">
              <p style="margin-bottom:0;">Rule Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e619">
              <p style="margin-bottom:0;">Spec It's On</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202736e625">
              <p style="margin-bottom:0;">Override*</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute with Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e607 ">
              <p style="margin-bottom:0;">Comp Deductible</p>
            </td>

            <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e613 ">
              <p style="margin-bottom:0;">Message</p>
            </td>

            <td data-label="Spec It's On" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e619 ">
              <p style="margin-bottom:0;">Collision coverage spec</p>
            </td>

            <td data-label="Override*" class="slds-cell-wrap" style="vertical-align:top;" headers="d202736e625 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
        </tbody>
      </table>

\* If an attribute rule has Override = Yes, that means the rule was set on the instance of the child spec that's attached to the Multi Auto root product spec. That means that the instance of the child spec on Multi Auto overrides the child spec.

To learn about how child spec inheritance and overrides work, see [Insurance Product Inheritance](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_inheritance_604117.htm&release=264.0.0&type=5 "Insurance product modeling includes two levels of inheritance: child spec inheritance and product class inheritance. By using inheritance, you can cut down the amount of time you spend individually creating every product model in your product catalog.").

## Surcharges

The Multi Auto insurance root product includes several surcharges set up to be calculated when quotes are created and policies are modified.

![Illustrates surcharges for the Multi Auto insurance root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/autorootproduct_taxandfee.png)

## Simulate Rating the Multi Auto Product

The Simulate tab on the root product spec has the ratings set up to simulate rating the Multi Auto product model. To learn about this setup, see [Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_rating_511129.htm&release=264.0.0&type=5 "When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.  The service does the following to price the product:").