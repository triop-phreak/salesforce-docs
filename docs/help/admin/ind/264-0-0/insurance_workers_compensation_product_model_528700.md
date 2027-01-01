---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61d8a9e7d15e201ca9cc5d74cbdf43626350f80552d7901e6fcb1cfd39dce790
title: Workers Compensation Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_workers_compensation_product_model_528700.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_product_model_528700.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3d5a48ec9d15f85a8f88ddf72cf7f8335c6d7b32d2b1ad4c38cd69de39fcbf8
description: To understand how the Workers Compensation application works, you need to figure out how the General Liability product is built.
products:
  - Insurance
release: "264"
---
# Workers Compensation Product Model

To understand how the Workers Compensation application works, you need to figure out how the General Liability product is built.

The product model is like the blueprint of the application. The product model underpins all the business processes used in the General Liability line of business. To learn about the components of product models in Vlocity Insurance, see the [Insurance and Health Product Models](https://docs.vlocity.com/en/insurance-and-health-product-models.html).

Here is a high-level product model for the Workers Compensation root product:

![Illustrates the high-level product model for the Workers Compensation commercial product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/workers_compensation.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can add only one Business but multiple Location items in the Workers Compensation model.

## Insured Items

The top-level insured items for the Workers Compensation product model are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e78">
              <p style="margin-bottom:0;">Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e84">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e90">
              <p style="margin-bottom:0;">Product Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e96">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e78 ">
              <p style="margin-bottom:0;">Business (WC)</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e84 ">
              <p style="margin-bottom:0;">wcBusiness</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e90 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e96 ">
              <p>This item contains all the attributes from the Applicant Business
                Terms attribute category.</p>
              <p style="margin-bottom:0;">You can add only one Business but
                multiple Location items in the Workers Compensation model.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e78 ">
              <p style="margin-bottom:0;">Location</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e84 ">
              <p style="margin-bottom:0;">locationWorkersComp</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e90 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e96 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Location Terms
                attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e78 ">
              <p style="margin-bottom:0;">Payroll Classification</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e84 ">
              <p style="margin-bottom:0;">ncciPayrollWC</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e90 ">
              <p style="margin-bottom:0;">Insured Party Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e96 ">
              <p style="margin-bottom:0;">This item contains attributes from the Policy Terms attribute
                category.</p>
            </td>

          </tr>
        </tbody>
      </table>

Values for these attributes are collected from the customer when they're shopping for insurance. Vlocity Insurance uses many of these attributes to rate the Workers Compensation product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

## Coverages

A coverage spec you create and attach to a product becomes a coverage that your users interact with in quote and policy purchase flows. They define the required and optional coverages on an insurance product.

The Workers Compensation product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e222">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e228">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196202e234">
              <p style="margin-bottom:0;">Required/Optional</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e222 ">
              <p style="margin-bottom:0;">Managed Care</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e228 ">
              <p style="margin-bottom:0;">wcCoverageDesc</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e234 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e222 ">
              <p style="margin-bottom:0;">Employers Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e228 ">
              <p style="margin-bottom:0;">wcEmpLiblty</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e234 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e222 ">
              <p style="margin-bottom:0;">Waiver of Subrogation</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e228 ">
              <p style="margin-bottom:0;">wcWaiverOfSub</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e234 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e222 ">
              <p style="margin-bottom:0;">Longshore and Harbor Workers' Compensation Act
                Coverage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e228 ">
              <p style="margin-bottom:0;">wcLongshoremen</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d196202e234 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
        </tbody>
      </table>

Your users interact with coverages in quote and policy flows so it's important that you create them wisely. To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Root Products

The root product spec is the container for the Workers Compensation product models. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

The root products contain a number of coverages, all of which are associated with the root product. This structure makes the Workers Compensation product a single instance product model. This means that whenever a quote is rated out for this product, if multiple businesses are included, each has the same level of coverage.

But with this structure, we're expecting that our customers will insure only one business per policy. Within the product, you can customize your quotes by adding different coverages and modifying their respective deductibles.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

Some product attributes are mapped to rating inputs. Attribute data is collected during a business process like quoting and passed on to product services to calculate prices.

All the attributes used in the Workers Compensation product models and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Superior Business and Economy Business product models? See the [Workers Compensation Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_attribute_catalog_528822.htm&release=264.0.0&type=5 "We've listed all the attributes used in the Workers Compensation application here by the category they fall under.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

The attribute's value data type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

## Simulate Rating the Product

We've set up ratings on the **Simulate** tab on the root product spec to simulate rating the Workers Compensation product models. If you want to figure out how we've set these up, see [Workers Compensation Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_rating_529012.htm&release=264.0.0&type=5 "When we quote and endorse the Workers Compensation product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").