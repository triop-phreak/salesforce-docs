---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a25f2dd415cb1d19da844d69edf2831ea865cdb7d3f35cd1e79a0c8264ed983
title: Configuration Rule Action Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_configuration_rule_action_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_configuration_rule_action_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bff51c06b1c5ddf2a0a3f6a852dfb057ad89c14212605cf38a8cf4e734a6f311
description: Product Configurator supports different action types based on the condition criteria.
products:
  - Insurance
release: "264"
---
# Configuration Rule Action Types

Product Configurator supports different action types based on the condition criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configurator is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

## Product Rules

Define conditions that determine how products and coverage options are configured based on specific criteria.

Action Types   
| Action Type | Description | Example |
| --- | --- | --- |
| Auto-Add | Automatically add a product to the bundle when the rule evaluates to true. | If users select the Collision coverage, add the Roadside Assistance coverage to the quote. |
| Auto-Remove | Automatically remove a product from the bundle when the rule evaluates to true. | If users select the Comprehensive coverage, remove the Roadside Assistance coverage from the quote. |
| Hide Product | Hide the product option from the product catalog when the rule evaluates to true. | If the applicant's age is under 25 years, hide the Senior Health Plan coverage. |
| Disable Product | Disable the product option from the product catalog when the rule evaluates to true. | If the coverage type is Liability Only, then disable the Roadside Assistance option. |
| Set Default Product | Automatically add a default product to the bundle when the rule evaluates to true. Users can deselect the default product. | If users select the Comprehensive coverage, add the Accident coverage by default. |
| Validate | Make sure that a product and its attributes are correctly configured by showing a validation message to the user. | If the Make is Tesla, the Year is earlier than 2014, and the Comprehensive Deductible is less than $500, show the message: "Tesla cars older than 10 years must have a Comprehensive Coverage deductible of $500 or more.” |
| Require | Make sure that users include a product along with its attributes by showing a validation message to the user. | If the user selects Comprehensive coverage in the Auto Gold bundle without Collision Deductible Waiver, show the message: "Select Collision Deductible Waiver with Comprehensive coverage." |
| Exclude | Exclude a product along with its attributes by showing a validation message to the user. | If the user selects Comprehensive Coverage and tries to add Towing Service, show the message: “Towing Service is not available with Comprehensive Coverage.” |

## Attribute Rules

Show users and customers the specific product attributes that are applicable to them for the insurance products that you quote, sell, and service. Attribute rules apply to the whole attribute. To create rules for specific attribute values, use Attribute Value Rules instead.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Action Types">
        <caption>Action Types</caption>
        <colgroup>
          <col style="width:19.72386587771203%">
          <col style="width:38.264299802761336%">
          <col style="width:42.01183431952663%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404622e220">Action Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404622e223">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d404622e226">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e220 ">Set Attribute</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e223 ">Set one or more attributes of a product to the appropriate value. Users can't
              override a value set by this rule. </td>

            <td data-label="Example" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d404622e226 ">If Collision coverage BI Person Limit is greater than $10000, then
              set Collision coverage Deductible as $500.</td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e220 ">Set Default Attribute Value </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e223 ">Set one or more attributes of a product to the appropriate value. Users can
              change this value when going through a quote or policy flow.</td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e220 ">Hide Attribute</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e223 ">Hide the attribute from the product when the rule evaluates to true.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e226 ">If the coverage type is Third-Party Liability Only, then hide the Collision
              Deductible attribute.</td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e220 ">Disable Attribute</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e223 ">Disable the attribute from the product when the rule evaluates to true.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d404622e226 ">If the coverage type is Comprehensive Coverage, disable the Third-Party
              Liability Limit attribute.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The Set Attribute and Set Default Attribute Value actions don't apply to extended attributes because their values are read-only and sourced from related records.

## Attribute Value Rules

Show your users and customers the specific product attribute values that are applicable to them. Attribute value rules are only applicable for attributes that have multiple discrete values, for example currency and text dropdown lists. Attribute Value Rules apply to specific values of an attribute. Supported action types:

Action Types   
| Action Type | Description | Example |
| --- | --- | --- |
| Hide Attribute Value | Hide one or more attribute values from the product when the rule evaluates to true. These rules apply only to picklist attributes, such as currency and text dropdowns. | If Driver Accident Points are greater than 5, hide the "Safe" value in Driver Rating. |
| Disable Attribute Value | Disable one or more attribute values from the product when the rule evaluates to true. | If the Vehicle Age is greater than 10 years, disable the "Premium" value in Coverage Level. |

## User Profile-Based Rules

User profile-based rules define conditions that adjust product configurations based on the user's role or profile. These rules make sure that different users, such as agents or customer service representatives, see and interact with only the product attributes and options that are tailored to their specific needs.

Action Types   
| Action Type | Description | Example |
| --- | --- | --- |
| Profile-Based Set Attribute Value | Show users unique product attribute values based on their user profile. | If a customer service representative creates a travel insurance quote, set the luggage loss coverage limit to $250. If a sales representative creates a quote, set the same coverage limit to $500. |
| Profile-Based Hide Attribute | Hide product attributes from specific user profiles. | If an insurance representative creates an auto insurance quote, hide the Rental Car Limit attribute. |