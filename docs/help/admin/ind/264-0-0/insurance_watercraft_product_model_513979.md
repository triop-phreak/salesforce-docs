---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63ac2f2674ea6cd611a024f5b460caa63c834d6c569a52a1e9c780022daa7ea2
title: Watercraft Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_watercraft_product_model_513979.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_product_model_513979.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c6c29fbf94e9d752c63ec6624eabdfdfa89ffe7fb4a1a33aa04c2016aa9c8a5
description: The product model underpins all the business processes used in the Watercraft line of business. The name of this product model is Marine.
products:
  - Insurance
release: "264"
---
# Watercraft Product Model

The product model underpins all the business processes used in the Watercraft line of business. The name of this product model is **Marine**.

This diagram shows the product model for the Marine root product at a high level:

![Illustrates the high-level product model for the Marine root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___marine_product_model.png)

The Marine product is a multi-instance product model that lets users create quotes for multiple vessels and an operator. This product model has the flexibility to handle complex combinations, such a quote that's got multiple vessels and coverages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Marine product currently doesn't allow multiple operators to be added. If you want to use a product model that allows multiple operators associated with multiple vessels, refer to the Multi Auto product model

The following sections catalog the components of the Marine product model.

## Insured Item: Vessel

The Insured Item Spec is the spec for vessels to be insured. It's named:

- Name: **Vessel**
- Product Code: **wiVessel**

It contains attributes that apply to a vessel, all in the Marine Vessel attribute category.

Values for these attributes get collected from the end customer who's shopping for insurance. Vlocity Insurance uses many of these attributes to help rate (price) the Marine product.

Each attribute is configured for this insured item spec on the right pane of this page. In your org, click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

![Illustrates the attributes for the Marine Vessel attribute category.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_marine_vessel.png)

To learn more about insured item specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Insured Party: Operator

The insured party spec represents operators for a Marine insurance product. It's named:

- Name: **Operator**
- Code: **wiOperator**

It contains attributes, all from the Marine Operator attribute category.

Values for these attributes get collected from the end customer who's shopping for insurance.

Each attribute is configured for this insured party spec on the right pane of this page. In your org, click each attribute name to see its configuration on the right pane.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

![Illustrates the attributes for the Marine Operator attribute category.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_marine_operator.png)

To learn more about insured party specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Coverages

Coverage specs define the required and optional coverages on an insurance product.

The watercraft product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53022e204">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53022e210">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53022e216">
              <p style="margin-bottom:0;">Parent Insured Item</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53022e222">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Hull Physical Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miHullPhysicalDamage</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Vessel</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Standard Deductible</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Vessel Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miVesselLiability</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miMedicalPayments</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Longshoremen's &amp;amp;amp; Harbor Workers Comp</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miLHWWorkersComp</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured with <strong class="uicontrol">Text</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Accidental Fuel Spill</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miAccidentalFuelSpill</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured with <strong class="uicontrol">Currency</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Paid Crew Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miPaidCrewLiability</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Radiobutton</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Personal Effects</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miPersonalEffects</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Commercial Towing</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miCommercialTowing</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Uninsured Boaters Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miUninsuredBoatersLiability</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Electronic Equipment Deductible</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miElectronicEquipmentDeductible</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Vessel</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Deductible</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Hurricane Protection</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miHurricaneProtection</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Additional Insured</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miAdditionalInsured</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Blank (Root Product)</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Limit</samp> attribute, configured as a <strong class="uicontrol">Number Single Value</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Marine Dinghy</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">MarineDinghy</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Vessel</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Deductible</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Marine Outboard Motor</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miMarineOutboardMotor</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Vessel</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Deductible</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e204 ">
              <p style="margin-bottom:0;">Marine Trailer</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e210 ">
              <p style="margin-bottom:0;">miMarineTrailer</p>
            </td>

            <td data-label="Parent Insured Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e216 ">
              <p style="margin-bottom:0;">Vessel</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d53022e222 ">
              <p style="margin-bottom:0;">Contains the&nbsp;<samp class="parmname">Deductible</samp> attribute, configured as a <strong class="uicontrol">Picklist Dropdown</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Marine Root Product

The root product spec is the container for the Marine product model. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

The Marine root product contains a number of coverages, which are associated either with the root product or with the Vessel insured items as a parent insured item.

![Illustrates coverages for the Marine root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_marine_coverages.png)

This structure makes Marine a multi-instance product model. This means that whenever a quote is rated out for this product, it can have different levels of coverage for each vessel in the quote.

![Illustrates the hierarchy for the Marine root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_marine.png)

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

All the attributes used in the Marine insurance product and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Marine product model? Visit the [Watercraft Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_attribute_catalog_514260.htm&release=264.0.0&type=5 "In this catalog, all attributes used for the Watercraft line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.").

## Rules

The Marine product doesn't currently include any rules, but you can add any of the following types of rules, depending on your requirements:

- Eligibility rules
- Workflow or underwriting rules
- Optional coverage rules
- Attribute rules

For information on how rules are implemented in a Vlocity Insurance Application, see the [Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_product_model_510425.htm&release=264.0.0&type=5 "The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.") section in the Auto Product Model.

## Surcharges

The Marine product doesn't currently include any surcharges. If required, you can add surcharges to be calculated when quotes are created and policies are modified. For information about adding surcharges, see [Taxes and Fees](https://help.salesforce.com/s/articleView?id=ind.insurance_taxes_and_fees_608285.htm&release=264.0.0&type=5 "Calculate applicable taxes on Vlocity Insurance quotes and policies, and applicable fees on Vlocity Health and Vlocity Insurance quotes and policies.").

## Simulate Rating the Marine Product

The Simulate tab on the root product spec has the ratings set up to simulate rating the Marine product model. To learn about this setup, see [Watercraft Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_rating_514632.htm&release=264.0.0&type=5 "When we quote and endorse the Marine product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vessels, and total premium.  The service does the following to price the product:").