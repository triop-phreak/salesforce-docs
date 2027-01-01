---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffb6aee202fffe014267e5aed617482466618b850f777fe37dbd67775f0e420
title: Business Owners Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_business_owners_product_model_519730.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_product_model_519730.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bc2b63c0fabe289a16bd8ee1fae54b9af24f6597d6d553dbda25aacfb25a8b6
description: To understand how the Business Owners' application works, you need to figure out how it's built. Read on to understand the Business Owners' product model.
products:
  - Insurance
release: "264"
---
# Business Owners Product Model

To understand how the Business Owners' application works, you need to figure out how it's built. Read on to understand the Business Owners' product model.

The Business Owners line of business offers these products:

- Economy Business
- Superior Business

The Superior Business product offers more coverages and deductibles than the Economy Business product. The Essential Business product is for commercial lines and lets you insure people as well as products.

The product model is like the blueprint of the application. The product model underpins all the business processes used in the Business Owners line of business. To learn about the components of product models in Vlocity Insurance, see the [Insurance and Health Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_product_models_603786.htm&release=264.0.0&type=5 "An insurance product model is a structured definition of a product that a company sells, then services. A product model acts as a blueprint for an insurance product.").

Here is a high-level product model for both the Economy Business and Superior Business root products. Here, the Business Owners Root Product can be either Economy Business or Superior Business.

![Illustrates the Business Owners product model at a high level.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/bo_product_model.png)

Carry on reading for a closer look into the product model components.

## Insured Items

The top-level insured items for the Business Owners product model are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e112">
              <p style="margin-bottom:0;">Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e118">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e124">
              <p style="margin-bottom:0;">Product Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e130">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e112 ">
              <p style="margin-bottom:0;">smallBusiness</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e118 ">
              <p style="margin-bottom:0;">smallBusiness</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e124 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e130 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Small Business
                attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e112 ">
              <p style="margin-bottom:0;">BusinessOwner</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e118 ">
              <p style="margin-bottom:0;">BusOwner</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e124 ">
              <p style="margin-bottom:0;">Insured Party Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e130 ">
              <p style="margin-bottom:0;">This item contains all the attributes from the Business Owner
                attribute category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e112 ">
              <p style="margin-bottom:0;">InsuredBusiness</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e118 ">
              <p style="margin-bottom:0;">InsuredBus</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e124 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e130 ">
              <p style="margin-bottom:0;">This item contains attributes from the Small Business attribute
                category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e112 ">
              <p style="margin-bottom:0;">BusinessLocation</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e118 ">
              <p style="margin-bottom:0;">BusLocation</p>
            </td>

            <td data-label="Product Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e124 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e130 ">
              <p style="margin-bottom:0;">This item contains attributes from the Small Business and Property
                Location attribute category.</p>
            </td>

          </tr>
        </tbody>
      </table>

Values for these attributes are collected from the customer when they're shopping for insurance. Vlocity Insurance uses many of these attributes to rate the Business Owners product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

## Coverages

A coverage spec you create and attach to a product becomes a coverage that your users interact with in quote and policy purchase flows. They define the required and optional coverages on an insurance product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Superior Business, Economy Business, and Essential Business product models use the same coverage specs.

The Business Owners product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e286">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e292">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117356e298">
              <p style="margin-bottom:0;">Required/Optional</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Business Property</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-BP</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">General Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-GL</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Tenants Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-TL</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Accounts Receivable</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-AR</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p>Optional for Economy Business and Superior
                Business</p>
              <p style="margin-bottom:0;">Required for Essential Business</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Rental Cars</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-RentCar</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Employee Fraud</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-EF</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p>Optional for Economy Business and Superior
                Business</p>
              <p style="margin-bottom:0;">Required for Essential Business</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Electronic Media</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-EM</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Employee Auto Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-EmpAuto</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Valuable Papers</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-VP</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e286 ">
              <p style="margin-bottom:0;">Signage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e292 ">
              <p style="margin-bottom:0;">bop-Signage</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d117356e298 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
        </tbody>
      </table>

Your users interact with coverages in quote and policy flows so it's important that you create them wisely. To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Root Products

The root product spec is the container for the Superior Business, Economy Business, and Essential Business product models. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

Both the Superior Business, Economy Business, and Essential Business root product spec are structured the same way.

The root products contain a number of coverages, all of which are associated with the root product. This structure makes the Superior Business, Economy Business, and Essential Business products single instance product models. This means that whenever a quote is rated out for this product, if multiple businesses are included, each has the same level of coverage.

But with this structure, we're expecting that our customers will insure only one business per policy. Within the product, you can customize your quotes by adding different coverages and modifying their respective deductibles.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

Some product attributes are mapped to rating inputs. Attribute data is collected during a business process like quoting and passed on to product services to calculate prices.

All the attributes used in the Superior Business and Economy Business product models and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Superior Business and Economy Business product models? See the [Business Owners Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_attribute_catalog.htm&release=264.0.0&type=5 "We've listed all the attributes used in the Business Owners application here by the category they fall under.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

The attribute's value data type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

## Simulate Rating the Product

We've set up ratings on the **Simulate** tab on the root product spec to simulate rating the Economy Business, Superior Business, and Essential Business product models. If you want to figure out how we've set these up, see [Business Owners Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_rating_520335.htm&release=264.0.0&type=5 "When we quote and endorse the Business Owners Policy products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:").

- **[Business Owners Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_attribute_catalog.htm&release=264.0.0&type=5)**  
    We've listed all the attributes used in the Business Owners application here by the category they fall under.