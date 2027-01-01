---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b2012fe1aac496707ae5782eda1b6d12403b9ff759f088178e42ddb40b0c5bf
title: Policy Product Management Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_product_management_definitions_609335.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_product_management_definitions_609335.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6d94a2840efe7892116ed49fb043d89195374f7bf1c21d6deb2d8ec5c4b53e8
description: Vlocity Insurance provides a robust administration environment to model and administer a wide range of insurance products. Correctly structuring products ensures consistent enforcement of pricing and rules throughout the policy lifecycle and reduces the effort of maintaining a large set of products.
products:
  - Insurance
release: "264"
---
# Policy Product Management Definitions

Vlocity Insurance provides a robust administration environment to model and administer a wide range of insurance products. Correctly structuring products ensures consistent enforcement of pricing and rules throughout the policy lifecycle and reduces the effort of maintaining a large set of products.

The Vlocity Insurance product model is designed to reflect the reality of the insurance industry, while also maximizing the reuse of components across the products. The set-up and ongoing administration of the product is managed completely within the Salesforce Lightning Experience, with minimal need for custom coding.

The illustration below details the different components used in creating a product and how they interact.

![Product Modeling diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/productmodeling.jpg)

The components of the model are described in the table below:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d234824e53">
            <p style="margin-bottom:0;">Term</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d234824e59">
            <p style="margin-bottom:0;">Definition</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d234824e65">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Insured Item Spec</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">The blueprint of the different types of objects that can be covered by the insurance product. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&amp;release=264.0.0&amp;type=5" title="Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.">Create Insured Item Specs</a>.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">For Watercraft Insurance, the insured items could refer to the vessel and the operator. For Pet Insurance, the insured item could refer to the eligible pet types, like dog, cat, or horse.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Coverage Spec</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">The type of coverage the insurance provides. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&amp;release=264.0.0&amp;type=5" title="Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.">Create Insurance Coverage Specs</a>.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">For Watercraft Insurance, the coverage could include damage to the vessel along with liability insurance for the operator. For Pet Insurance, the coverage could include co-insurance, annual deductible, and annual benefit limit.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Products</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">A Product refers to an Insurance Product. It is composed of coverage and insured items, see <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&amp;release=264.0.0&amp;type=5" title="Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.">Root Product Specs</a>
            </p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">A Watercraft Insurance product could be composed of the vessel and operator for Insured Items and damage and operator liability for Coverage. A Pet Insurance product could be composed of a Pet for the Insured Item and the coverage could consist of Annual Deductible and Co-Insurance.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Eligibility Rules</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">Eligibility Rules help determine the type of Insurance Products a user is eligible for based their information. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_create_product_eligibility_rules_607661.htm&amp;release=264.0.0&amp;type=5" title="Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.">Create Eligibility Rules</a>.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">If a user's age is greater than or equal to 65 they are eligible for Medicaid. If the user's age is less than 65, they are not eligible.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Underwriting Rules</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">Underwriting Rules can help you better automate progression through the quoting process. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_underwritingworkflowrules_607457.htm&amp;release=264.0.0&amp;type=5" title="Underwriting (workflow) rules can help automate your business processes as quotes get issued as policies, when policies become eligible for mid-term adjustments (MTAs), when it's time to renew or cancel a policy, and for claims processing.">Creating Underwriting Rules</a>
            </p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">For Watercraft Insurance, you could create an underwriting rule that automatically declines applications where the vessel's age is over 25 years.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Calculation Matrix</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">Calculation Matrices are used in conjunction with Calculation Procedures to determine the insurance rates. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_using_a_matrix_lookup_with_insurance_rules_608252.htm&amp;release=264.0.0&amp;type=5" title="You can use a matrix lookup when you create underwriting eligibility rules.">Using a Matrix Lookup with Insurance Rules</a> .</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">For Watercraft Insurance, the hull material is a factor in the insurance price. For example, the WatercraftHullMaterial matrix may have an entry for Wood with a physical damage factor of 1.8 and liability factor of 1; an entry for Metal with physical damage factor of 1.05 and liability factor of 1.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Calculation Procedures</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">Calculation Procedures are used along with Calculation Matrix Lookup to determine the final price for an insurance quote, see <a href="https://help.salesforce.com/s/articleview?id=xcloud.os_declarative_calculation_procedures.htm&amp;type=5" target="_blank">Declarative Calculation Procedures</a>.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">A Calculation Procedure for Boat Insurance would have variables and constants along with the calculation steps. A variable would be WatercraftHullMaterial and a Constant would be baseLiability number that is always consistent. The calculation steps consist of matrix lookups and calculations. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Get Rated Products</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">The service used in the OmniScript to return the eligible priced products based on the end user's input.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.">InsProductService: getRatedProducts</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Reprice Product</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">The service used in the OmniScript to return the price of the product based on the end user's specifications.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&amp;release=264.0.0&amp;type=5" title="Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.">InsPolicyService: repriceProduct</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Create Update Quote</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">The service used in the OmniScript to create a new quote or update an existing quote.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.">InsQuoteService: createUpdateQuote</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e53 ">
            <p style="margin-bottom:0;">Create Update Policy</p>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e59 ">
            <p style="margin-bottom:0;">The service used in the OmniScript to create a new policy or update an existing policy.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d234824e65 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&amp;release=264.0.0&amp;type=5" title="Use this service to create a new insurance policy or to update an existing policy with new information.">InsPolicyService: createUpdatePolicy</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>