---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f55f68489b43141a55176d2b598c32dbab02a17e712cc36327a4950935c6e57
title: Commercial Auto Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_commercial_auto_product_model_526841.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_product_model_526841.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0745e1e6cd5c9888f496f52d881d7ef0660d0e32d2e15533a1b5c4898445594
description: The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles that are tied to a single location.
products:
  - Insurance
release: "264"
---
# Commercial Auto Product Model

The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles that are tied to a single location.

## Insured Items

The insured items in Commercial Auto product are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e44">
              <p style="margin-bottom:0;">Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e50">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e56">
              <p style="margin-bottom:0;">Product Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e62">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e44 ">
              <p style="margin-bottom:0;">Business</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e50 ">
              <p style="margin-bottom:0;">business</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e56 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e62 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Applicant Business
                Terms attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e44 ">
              <p style="margin-bottom:0;">Location</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e50 ">
              <p style="margin-bottom:0;">location</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e56 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e62 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Hazards and
                Location Terms attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e44 ">
              <p style="margin-bottom:0;">Vehicle</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e50 ">
              <p style="margin-bottom:0;">autoVehicle</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e56 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e62 ">
              <p style="margin-bottom:0;">This item contains attributes from the Auto Vehicle attribute
                category.</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about insured item specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Coverages

Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

The Commercial Auto product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e189">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e195">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67442e201">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e189 ">
              <p style="margin-bottom:0;">Collision</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e195 ">
              <p style="margin-bottom:0;">autoCollision</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e201 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Collision Deductible</samp> power
                attribute, configured with <strong class="uicontrol">Currency Dropdown</strong>
                values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e189 ">
              <p style="margin-bottom:0;">Comprehensive</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e195 ">
              <p style="margin-bottom:0;">autoComp</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e201 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Comp Deductible</samp> power attribute,
                configured with <strong class="uicontrol">Currency Dropdown</strong>
                values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e189 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e195 ">
              <p style="margin-bottom:0;">autoMedical</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e201 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Med Pay Person Limit</samp> power
                attribute, configured with <strong class="uicontrol">Currency Dropdown</strong>
                values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e189 ">
              <p style="margin-bottom:0;">Uninsured Motorist</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e195 ">
              <p style="margin-bottom:0;">autoUM</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e201 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">UM Limit</samp> power attribute,
                configured as a <strong class="uicontrol">Picklist
                  Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e189 ">
              <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e195 ">
              <p style="margin-bottom:0;">autoBIPD</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d67442e201 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">BIPD Limit</samp> power attribute, set
                up as a <strong class="uicontrol">Multivalue Picklist</strong> with a list of
                split-limit values.</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Commercial Auto Root Product

The root product spec is the container for the Commercial Auto product model. The system uses the data stored in this product model in downstream business processes, including quoting, and issuing policies.

The Vehicle insured item spec is a child of the Location insured item spec, which makes Vehicle a grandchild of the Commercial Auto root product. This hierarchy creates a parent > children > grandchildren product structure. When the Commercial Auto product is rated out for quoting and a policy gets issued, multiple vehicles can be associated with one location. The vehicle records are stored only once, despite being associated with multiple locations.

The Commercial Auto root product contains a number of coverages, all of which are associated with the Location insured item as a parent insured item. This structure makes Commercial Auto a multi-instance product model. This means that whenever a quote is rated out for this product, each location in the quote can have its own different levels of coverage.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

All the attributes used in the CommercialAuto insurance product and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Multi Auto product model? Visit the [Auto Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_attribute_catalog.htm&release=264.0.0&type=5 "In this catalog, all attributes used for the Auto line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

For specific limit and deductible attributes that we use to describe policy terms, more information is defined:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type

Attributes that have these fields set are called power attributes. Power attributes are defined for policy terms so that the claims system can track them.

To learn more about power attributes, including when to use them and how to set them up, see [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").

## Simulate Rating

The Simulate tab on the root product spec has the ratings set up to simulate rating the Multi Auto product model. To learn about this setup, see [Auto Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_rating_511129.htm&release=264.0.0&type=5 "When we quote and endorse Auto products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vehicles, and total premium.  The service does the following to price the product:").