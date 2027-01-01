---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb83c3baadb222b3545567639aa95afbca573e3e074a7f473136beda1233083
title: Insurance Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_and_health_rules_606729.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_rules_606729.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4659a13d39f8da18d6f17be494f575bfb4d05dae1711f25c981d97a858880be5
description: Rules define the way Insurance products behave when those products are quoted, sold, and serviced.
products:
  - Insurance
release: "264"
---
# Insurance Rules

Rules define the way Insurance products behave when those products are quoted, sold, and serviced.

With so many different types of rules available for Insurance products, it's important to use the right rules at the right time for the right jobs.

## Rules Areas

You can use Insurance rules in five areas.

- **Product**
    
    - Underwriting
    - Eligibility
- **State Model**
    
    - State Transition
- **Optional Coverage**
    
    - Eligibility
    - Required Coverage
    - Default Selected
    - Validation
    - Relationship
- **Attribute**
    
    - Set Value
    - Set Default Value
    - Message
    - Hide
- **Attribute Value**
    
    - Hide

## Types of Rules, Defined

Here's what each type of rule does:

Default Selected

You specify when an optional coverage is selected by default using these rules.

Users can manually deselect coverages selected by these rules.

For example, for Roadside Assistance optional coverage in an Auto policy, you can create a rule that makes Roadside Assistance selected by default when Comprehensive coverage is selected.

Eligibility

When an eligibility rule evaluates to true, the product or optional coverage is available to the user during the quote process.

For example, you use eligibility rules to filter out products that aren't available in a customer's location.

For an optional coverage example, you can use an eligibility rule on an Economy Homeowners product to filter out an optional coverage for Fine Art.

Hide

When a hide rule evaluates to true, the system hides the attribute or attribute value the rule is attached to.

Message

When a message rule evaluates to true, the system displays the message you input into the rule.

Relationship

Use relationship rules to create relationships between optional coverages. For example, you can set a relationship rule that makes Optional Coverage A and Optional Coverage B mutually exclusive.

Required Coverage

For some insurance products, an optional coverage may be required. You can create rules that describe in what situations an optional coverage is required.

For example, an auto insurance policy requires Collision Deductible Waiver coverage when Comprehensive coverage is selected.

Set Default Value

Use Set Default Value rules to decide on a value to display as the default for an attribute.

When a set default value evaluates to true, the default value specified in the rule becomes the default value for the attribute. Users can choose or enter a different value if they want to.

State Transition

Similar to underwriting (workflow) rules, state transition rules define what action and/or transition happens when a rule evaluates to true.

You set up state transition rules on the state model. That way, the state transition rules apply to all products that use the state model.

Underwriting (workflow)

Underwriting (workflow) rules define what action or transition happens when a rule evaluates to true.

Underwriting (workflow) rules get set up on products and have access to all product attributes and attribute values. They can be invoked for the quote object, policy object, or claim object.

Rules get hooked up to Vlocity Actions which get invoked when the rule evaluates to true.

For example, some of the things the Vlocity Actions you attach to rules can do are:

- Decline
    
    If a Decline rule evaluates to true, the quote or policy is not issued.
- Automatic Issue
    
    If an Automatic Issue rule evaluates to true, the quote or policy is issued.
- Underwriter Review
    
    If an Underwriter Review rule evaluates to true, the quote or policy goes to an underwriter for review.
- Generate Trailing Documents
    
    If a Generate Trailing Documents rule evaluates to true, the specified documents get generated.

Validation

If you need to validate optional coverages (such as making sure an optional coverage is not selected when it's set as mutually exclusive to another optional coverage that is selected), you can create optional coverage validation rules. These rules can display errors message you write that tells your users what they need to do to fix the problem so that they can add the optional coverage to their quotes or policies.

Set Value

Use Set Value rules to set an attribute value on a coverage, insured item, or product. When a Set Value rule evaluates to true, the specified value is set on an attribute.

For example, if a Deductible attribute has a Set Value rule, when that rule evaluates to true, the Deductible attribute value is set to the amount specified in the rule.

## Where Rules Get Run

Most Insurance rules are run on the back end; that is, by the Apex server.

The following types of rules are run on the front end; that is on the JavaScript client:

- Attribute
    
    - Hide
    - Message
- Attribute Value
    
    - Hide

## When to Use Which Types of Rules

All rules are not created equal, and each type works best for certain business needs.

This chart gives a basic overview of best practices for using rules in the different areas.

![An overview of best practices for using rules in the different areas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_and_health_rules_usage_chart.png)

Another way to think about when to use rules is based on when in the user experience the rules run and impact the experience.

1. Before Insurance displays products to the user:
    
    - Eligibility rules
        
        - Set up on the Product > Rules tab of a root product spec.
        - Run by invokeProductRules.
2. When products are displayed:
    
    - Optional coverage rules (all types)
        
        - Set up on the Product > Coverages tab of a root product spec, on specific coverages.
        - Run by InsProductService:getRatedProducts, the single root quote UI, multi-root quote UI, and large group quote UI.
    - Attribute rules
        
        - All types of attribute rules are set up on the Attributes tab of a root product spec, coverage spec, insured item spec, insured party spec, or rating facts spec.
        - Attribute set default value rules are run by InsProductService:getRatedProducts.
            
            Keep in mind that:
            
            - If a single attribute is set up with both a Set Value attribute rule and a Set Default Value attribute rule, getRatedProducts applies only the Set Default Value attribute rule.
            - As a best practice, when you set up attribute rule expressions, don't reference attribute values in lower-level structures.
        - Attribute hide rules and message rules are run by Javascript on the front end.
    - Attribute value hide rules
        
        - Set up on the Product > Attributes tab of a root product spec, coverage spec, insured item spec, insured party spec, or rating fact spec.
        - Run by JavaScript on the front end.
3. When users configure products, insured items, insured parties, and coverages:
    
    - Optional coverage validation rules and relationship rules are run by InsProductService:repriceProduct, single-root quote UI, multi-root quote UI, and large group quote UI.
    - Attribute set value rules are run by InsProductService:repriceProduct.
    - Attribute message rules and hide rules are run by Javascript on the front end.
    - Attribute value hide rules are run by Javascript on the front end.
4. After users submit configured products for quote, policy issue, or MTA (endorsement):
    
    - Underwriting rules
        
        - Set up on the Rules tab of the root product spec.
        - Run by the invokeProductRules service.
    - State transition rules
        
        - Set up on the Rules Admin tab of the State Model Version.
        - Run by the StateRuleService: invokeRules service.

## How and Where the System Handles Rules

Insurance services and UIs execute rules and different times and in different ways.

Here's how and where Insurance services execute rules:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="text-align:left;vertical-align:top;" id="d106080e626">
              <p style="margin-bottom:0;">Rules</p>
            </th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="text-align:left;vertical-align:top;" id="d106080e632">
              <p style="margin-bottom:0;">Services</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Area</p>
            </td>

            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Engine</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">InsProductService: getRatedProducts</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">InsProductService: repriceProducts</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">invokeProductRules</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">InsProductService: runRules</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">insQuoteService: getQuoteDetails</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Eligibility</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Underwriting (workflow)</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">State Model</p>
            </td>

            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">State Transition</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Optional Coverage</p>
            </td>

            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Eligibility</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Required Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Default Selected</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Validation</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Defaults to False</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Defaults to False</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Relationship</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Defaults to False</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Defaults to False</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Set Value</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Defaults to True</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Set Default Value</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Defaults to True</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Message</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">JavaScript</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Hide</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">JavaScript</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Attribute Value</p>
            </td>

            <td data-label="Services" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">Hide</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e626 ">
              <p style="margin-bottom:0;">JavaScript</p>
            </td>

            <td class="slds-cell-wrap" style="text-align:justify;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d106080e632 "> </td>

          </tr>
        </tbody>
      </table>

Here's how and where the Lightning Web Component-based Quote UI executes rules:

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d106080e1228">
              <p style="margin-bottom:0;">Rules</p>
            </th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d106080e1234">
              <p style="margin-bottom:0;">Quote LWC Actions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Area</p>
            </td>

            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Engine</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">Add Root Product</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">Add Insured Item</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">Edit Insured Item</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">Add Optional Coverage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Eligibility</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Workflow</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Optional Coverage</p>
            </td>

            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Eligibility</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Required Coverage</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Default Selected</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Validation</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Relationship</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Set Value</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Set Default Value</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Apex</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 "> </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Message</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">JavaScript</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Hide</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">JavaScript</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Attribute Value</p>
            </td>

            <td data-label="Quote LWC Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">Hide</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1228 ">
              <p style="margin-bottom:0;">JavaScript</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e1234 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Using Rating Facts directly in Product Attribute Rules (type: Message) is not currently supported.

## What's Next

Start planning your rule sets for different areas of your product models and state models.

- **[Underwriting (Workflow) Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_underwritingworkflowrules_607457.htm&release=264.0.0&type=5)**  
    Underwriting (workflow) rules can help automate your business processes as quotes get issued as policies, when policies become eligible for mid-term adjustments (MTAs), when it's time to renew or cancel a policy, and for claims processing.
- **[Create Product Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_product_eligibility_rules_607661.htm&release=264.0.0&type=5)**  
    Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.
- **[Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules.htm&release=264.0.0&type=5)**  
    Several types of rules apply to optional coverages on Insurance and Health products. Set rules up based on eligibility for optional coverage, whether optional coverages are required or selected by default, and valid combinations of optional coverages.
- **[Attribute Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_rules_607965.htm&release=264.0.0&type=5)**  
    Show users and customers exactly the right product attributes and attribute values for the insurance products that you quote, sell, and service.
- **[Create Attribute Value Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_attribute_value_rules_608112.htm&release=264.0.0&type=5)**  
    Use Attribute Value Rules to determine if and when an attribute value is visible to users.
- **[Rules Log](https://help.salesforce.com/s/articleView?id=ind.insurance_rules_log_608151.htm&release=264.0.0&type=5)**  
    The Rules Log is a Lightning web component that shows the history of all the rules run that result in a state transition. These details help users understand how records have transitioned from one state to another.
- **[Using a Matrix Lookup with Insurance Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_using_a_matrix_lookup_with_insurance_rules_608252.htm&release=264.0.0&type=5)**  
    You can use a matrix lookup when you create underwriting eligibility rules.