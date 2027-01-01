---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9636f66f314b934dc8b8021d38e47529aa191d7ca4d4287089f68106a668176
title: Property Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_property_product_model_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_property_product_model_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60862ece29f0acaad627d0317ca56006b97df3943b820654935cb33877d27d18
description: "The product models underpin all the business processes used in the Property line of business. The name of these product models are:"
products:
  - Insurance
release: "264"
---
# Property Product Model

The product models underpin all the business processes used in the Property line of business. The name of these product models are:

- Homeowners
- Renters

This diagram shows the product model for the Homeowners root product at a high level:

![Illustrates the Homeowners root product model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/homeowners_productmodel_diagram.png)

This diagram shows the product model for the Renters root product at a high level:

![Illustrates the product model for the Renters root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/renters_productmodel_diagram.png)

The following sections catalog the components of the Homeowners and Renters product models.

## Insured Items

The top-level Insured Item Spec for the Homeowners product model is:

- Name: **Home**
- Product Code: **propHome**

This item contains all the attributes from the Property Location attribute category.

Values for these attributes are collected from the customer when they're shopping for insurance. Vlocity Insurance uses many of these attributes to rate the Homeowners product.

Each attribute is configured for this insured item spec on the right pane of this page. Click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

The top-level Insured Item Spec for the Renters product model is:

- Name: **Home**
- Product Code: **propHomeRental**

Values for these attributes are collected from the customer when they're shopping for insurance. Vlocity Insurance uses many of these attributes to rate the Renters product.

Each attribute is configured for this insured item spec on the right pane of this page. Click each attribute name to see its configuration on the right pane. Scroll down to see if the Rating checkbox is selected. If it's selected, this attribute is used to rate the insurance product.

Many of these attributes correspond to user inputs in the quote OmniScript and quote UI.

The child Insured Item Spec associated to both the propHome and propHomeRental Insured Item Specs for both the Homeowners and Renters product models is:

- Name: **Scheduled Item**
- Product Code: **propItem**

It contains attributes from the Property Item attribute category.

To learn more about insured item specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Coverages

Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Both the Homeowners and the Renters product models use the same coverage specs.

The Homeowners product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e221">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e227">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e233">
              <p style="margin-bottom:0;">Required/Optional</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Dwelling</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propDWLLG</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Other Structures</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propOS</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Personal Property</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propPERSPROP</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Loss of Use</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propUSGLSS</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Personal Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propLIAB</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propMEDPAY</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Specified Valuables</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propSVAL</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Building Ordinance</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propBLDORD</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e221 ">
              <p style="margin-bottom:0;">Sewer Backup</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e227 ">
              <p style="margin-bottom:0;">propSEWER</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e233 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
        </tbody>
      </table>

The Renters product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e451">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e457">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e463">
              <p style="margin-bottom:0;">Required/Optional</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e451 ">
              <p style="margin-bottom:0;">Personal Property</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e457 ">
              <p style="margin-bottom:0;">propPERSPROP</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e463 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e451 ">
              <p style="margin-bottom:0;">Loss of Use</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e457 ">
              <p style="margin-bottom:0;">propUSGLSS</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e463 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e451 ">
              <p style="margin-bottom:0;">Personal Liability</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e457 ">
              <p style="margin-bottom:0;">propLIAB</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e463 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e451 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e457 ">
              <p style="margin-bottom:0;">propMEDPAY</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e463 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e451 ">
              <p style="margin-bottom:0;">Specified Valuables</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e457 ">
              <p style="margin-bottom:0;">propSVAL</p>
            </td>

            <td data-label="Required/Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e463 ">
              <p style="margin-bottom:0;">Optional</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

## Root Products

The root product spec is the container for the Homeowners and Renters product models. The system uses the data stored in this product model in downstream business processes, including quoting, issuing policies, and adjudicating claims.

Both the Homeowners root product spec and the Renters root product spec are structure the same way.

The Scheduled Item insured item spec is a child of the Home insured item spec. This makes Scheduled Item a grandchild of the Homeowner root product and of the Renter root product. This hierarchy creates a parent > children > grandchildren product structure. This means that a customer can add multiple scheduled items to their home.

The Homeowners and Renters root products contain a number of coverages, all of which are associated with the root product. This structure makes Homeowners and Renters single instance product models. This means that whenever a quote is rated out for this product, if multiple homes are included, each has the same level of coverage.

But with this structure, we're expecting that our customers will insure only one home or rental per policy.

To learn about how to set up root product specs, see [Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.").

## Attributes

All the attributes used in the Homeowners and Renters product models and the insured item spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Homeowners and Renters product models? Visit the [Property Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_property_attribute_catalog_516721.htm&release=264.0.0&type=5 "We use a whole lot of attributes to build the products for this Application. In this catalog, each Attribute Category has a table, with all its attributes listed.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

For specific limit and deductible attributes that we use to describe policy terms, more information is defined:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type

Attributes that have these fields set are called power attributes. Power attributes are defined for policy terms so that the claims system can track them.

To learn more about power attributes, including when to use them and how to set them up, see [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").

The attribute's value data type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

For example, this attribute configuration comes from the

## Optional Coverage Rules

The Homeowners product includes optional coverage rules.

On the Specified Valuables coverage spec, two optional coverage rules have been set up:

- Eligibility Rule
    
    When this rule evaluates to true, Vlocity makes this coverage available to a customer in a quote flow.
- Default Selected Rule
    
    When this rule evaluates to true, this optional coverage is selected by default.

To learn how to create your own optional coverage rules, see [Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules.htm&release=264.0.0&type=5 "Several types of rules apply to optional coverages on Insurance and Health products. Set rules up based on eligibility for optional coverage, whether optional coverages are required or selected by default, and valid combinations of optional coverages.").

## Rules

The Homeowners product model includes a few rules. The Renters product model does not have any rules set on them.

## Attribute Rules

The Homeowners product includes the following attribute rules:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e774">
              <p style="margin-bottom:0;">Attribute Code with Rule</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e780">
              <p style="margin-bottom:0;">Rule Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e786">
              <p style="margin-bottom:0;">Spec It's On</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d294206e792">
              <p style="margin-bottom:0;">Override*</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute Code with Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e774 ">
              <p style="margin-bottom:0;">ptLimitOS</p>
            </td>

            <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e780 ">
              <p style="margin-bottom:0;">Set Value</p>
            </td>

            <td data-label="Spec It's On" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e786 ">
              <p style="margin-bottom:0;">Other Structures coverage spec</p>
            </td>

            <td data-label="Override*" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e792 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Code with Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e774 ">
              <p style="margin-bottom:0;">ptLimitCTS</p>
            </td>

            <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e780 ">
              <p style="margin-bottom:0;">Set Value</p>
            </td>

            <td data-label="Spec It's On" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e786 ">
              <p style="margin-bottom:0;">Personal Property coverage spec</p>
            </td>

            <td data-label="Override*" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e792 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute Code with Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e774 ">
              <p style="margin-bottom:0;">ptLimitUSGLSS</p>
            </td>

            <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e780 ">
              <p style="margin-bottom:0;">Set Value</p>
            </td>

            <td data-label="Spec It's On" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e786 ">
              <p style="margin-bottom:0;">Loss of Use coverage spec</p>
            </td>

            <td data-label="Override*" class="slds-cell-wrap" style="vertical-align:top;" headers="d294206e792 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
        </tbody>
      </table>

\* If an attribute rule has Override = Yes, that means the rule was set on the instance of the child spec that's attached to the root product spec. That means that the instance of the child spec on the root product spec overrides the child spec.

To learn about how child spec inheritance and overrides work, see [Insurance Product Inheritance](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_inheritance_604117.htm&release=264.0.0&type=5 "Insurance product modeling includes two levels of inheritance: child spec inheritance and product class inheritance. By using inheritance, you can cut down the amount of time you spend individually creating every product model in your product catalog.").

## Simulate Rating the Product

The Simulate tab on the root product spec has the ratings set up to simulate rating the Homeowners and Renters product models. To learn about how we set these up, see [Property Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_property_attribute_catalog_516721.htm&release=264.0.0&type=5 "We use a whole lot of attributes to build the products for this Application. In this catalog, each Attribute Category has a table, with all its attributes listed.").