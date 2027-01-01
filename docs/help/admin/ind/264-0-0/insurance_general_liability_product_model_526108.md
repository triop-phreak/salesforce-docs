---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6338588d0218ae985f2b473bbf7f605e3c4d39e50aa5ee9628f9eddf599de5ed
title: General Liability Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_general_liability_product_model_526108.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_product_model_526108.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c68ead34ab28956f8f4ae6c237af8a8cb9ff24c50f920c1990d925d59030a03
description: To understand how the General Liability application works, you need to figure out how the General Liability product is built.
products:
  - Insurance
release: "264"
---
# General Liability Product Model

To understand how the General Liability application works, you need to figure out how the General Liability product is built.

The product model is like the blueprint of the application. The product model underpins all the business processes used in the General Liability line of business. To learn about the components of product models in Vlocity Insurance, see the [Insurance and Health Product Models](https://docs.vlocity.com/en/insurance-and-health-product-models.html).

Here is a high-level product model for the General Liability root product:

![Illustrates the product model for the General Liability product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/generalliability.png)

Carry on reading for a closer look into the product model components.

## Insured Items

The top-level insured items for the General Liability product model are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e75">
              <p style="margin-bottom:0;">Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e81">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e87">
              <p style="margin-bottom:0;">Product Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e93">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e75 ">
              <p style="margin-bottom:0;">Business</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e81 ">
              <p style="margin-bottom:0;">business</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e87 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e93 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Applicant Business
                Terms attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e75 ">
              <p style="margin-bottom:0;">Location</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e81 ">
              <p style="margin-bottom:0;">location</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e87 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e93 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Hazards and
                Location Terms attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e75 ">
              <p style="margin-bottom:0;">Building</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e81 ">
              <p style="margin-bottom:0;">building</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e87 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e93 ">
              <p style="margin-bottom:0;">This item contains attributes from the Small Building Terms
                attribute category.</p>
            </td>

          </tr>
        </tbody>
      </table>

Values for these attributes are collected from the customer when they're shopping for insurance. Vlocity Insurance uses many of these attributes to rate the General Liability product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

## Coverages

A coverage spec you create and attach to a product becomes a coverage that your users interact with in quote and policy purchase flows. They define the required and optional coverages on an insurance product.

The General Liability product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e216">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e222">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220019e228">
              <p style="margin-bottom:0;">Required/Optional</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e216 ">
              <p style="margin-bottom:0;">Medical Expense</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e222 ">
              <p style="margin-bottom:0;">medExpense</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e228 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e216 ">
              <p style="margin-bottom:0;">Property Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e222 ">
              <p style="margin-bottom:0;">propDamage</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e228 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e216 ">
              <p style="margin-bottom:0;">Bodily Injury</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e222 ">
              <p style="margin-bottom:0;">bodInjury</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e228 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e216 ">
              <p style="margin-bottom:0;">Premise Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e222 ">
              <p style="margin-bottom:0;">premiseLiability</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e228 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e216 ">
              <p style="margin-bottom:0;">Location Coverage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e222 ">
              <p style="margin-bottom:0;">locCoverage</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d220019e228 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
        </tbody>
      </table>

Your users interact with coverages in quote and policy flows so it's important that you create them wisely. To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Root Products

The root product spec is the container for the General Liability product models. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

The root products contain a number of coverages, all of which are associated with the root product. This structure makes the General Liability product a single instance product model. This means that whenever a quote is rated out for this product, if multiple businesses are included, each has the same level of coverage.

But with this structure, we're expecting that our customers will insure only one business per policy. Within the product, you can customize your quotes by adding different coverages and modifying their respective deductibles.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

Some product attributes are mapped to rating inputs. Attribute data is collected during a business process like quoting and passed on to product services to calculate prices.

All the attributes used in the General Liability product models and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the General Liability product model? See the [General Liability Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_attribute_catalog_526235.htm&release=264.0.0&type=5 "We've listed all the attributes used in the General Liability application here by the category they fall under.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

The attribute's value data type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

## Simulate Rating the Product

We've set up ratings on the **Simulate** tab on the root product spec to simulate rating the General Liability product model. If you want to figure out how we've set these up, see [General Liability Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_rating_526478.htm&release=264.0.0&type=5 "When we quote and endorse the General Liability products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").