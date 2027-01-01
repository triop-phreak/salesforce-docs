---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e43fdaeb83973b9ebea4343b02e0814be46860f8089c40669358f7bf028d649
title: Product Underwriting Rules for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_product_underwriting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_underwriting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de80632295f768628a02f515810682fda035d2732514154cdf7765d6ce63d4c1
description: Decide the criteria for transitioning a quote to a target stage. Define stage definitions and configure stage transitions, and then create underwriting rules to define the transition criteria for those stages. Run automated actions when the underwriting rules succeed or fail.
products:
  - Insurance
release: "264"
---
# Product Underwriting Rules for Insurance

Decide the criteria for transitioning a quote to a target stage. Define stage definitions and configure stage transitions, and then create underwriting rules to define the transition criteria for those stages. Run automated actions when the underwriting rules succeed or fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385044e68">Permission set license</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385044e71">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d385044e68 ">Digital Insurance Product Administration</td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d385044e71 ">Allows users to create underwriting rules.</td>

        </tr>
        <tr class="">
          <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d385044e68 ">Industries Stage Management Addon</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d385044e108">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d385044e108 ">To access objects and interfaces required to configure underwriting rules</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d385044e108 ">Fulfilment Designer</td>

        </tr>
      </tbody>
    </table>

Underwriting rules apply conditions and actions at different stages of a quote and evaluate whether the quote can move to a target stage. Depending on the evaluation outcome, the quote record moves to the target stage or remains in its current stage.

When you configure underwriting rules, specify actions for both true and false outcomes. For example, create a rule to move a quote from Submitted to Underwriter Review stage if the Risk Category for the Auto Driver product is High. Then, specify an action that notifies the underwriter through email when the rule outcome is true.

Use the Business Rules Engine or Constraint Rules Engine as the evaluation engine for underwriting rules. For Business Rules Engine, specify up to five compound conditions, with each condition evaluating expressions for up to five fields or attributes of the root product. For Constraint Rules Engine, define your underwriting rule in the constraint model for the root product by using the constraint modeling language (CML).

**Underwriting Rules Flow**

![Underwriting Rules Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/underwriting_intro.png)

## Considerations for Using Underwriting Rules

- Use underwriting rules to define conditions for a specific root product, rather than for an entire object type such as Quote. While rules configured in Stage Management apply to transitions across all quotes, product underwriting rules apply to a single root product.
- Use Stage Management to define stage definitions and configure stage transitions. Use underwriting rules to define criteria and actions for those stage transitions.
- An underwriting rule group includes all the rules defined for a particular stage transition, such as Draft to Submitted. All the rules in a rule group must use the same evaluation engine. A rule group doesn’t support a configuration where some rules use the Business Rules Engine and others use the Constraint Rules Engine.
- In multi-root quotes, the underwriting rules for every root product must use the same evaluation engine for a specific quote stage transition.

- **[Set Up Underwriting Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_underwriting_rules.htm&release=264.0.0&type=5)**  
    Before creating underwriting rules, set up stage management, configure rule library, and add the Underwriting Rules component to the Product details page.
- **[Configure Sharing Rules for Customer Community Users](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_underwriting_sharing_settings.htm&release=264.0.0&type=5)**  
    Sharing rules give customer community users access to records that are relevant for using underwriting rules.
- **[Create an Underwriting Rule](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_underwriting_rules.htm&release=264.0.0&type=5)**  
    Create underwriting rules to control quote stage transitions. The quote progresses to the target stage if the root product meets the specified criteria. Define underwriting rules that use Business Rules Engine or Constraint Rules Engine for their evaluation.
- **[Underwriting Rule Groups](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_underwriting_rule_groups.htm&release=264.0.0&type=5)**  
    Underwriting rules are organized into groups based on object type and transition step. All rules in a group use the same engine type: Business Rules Engine or Constraint Rules Engine.
- **[Example: Quote Transition from Submitted to Approved](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_quote_transition.htm&release=264.0.0&type=5)**  
    This example shows how an admin can configure conditions to transition a quote from Submitted to either Approved or Underwriter Review.
- **[Evaluation of Underwriting Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_underwriting_rule_evaluation.htm&release=264.0.0&type=5)**  
    You can evaluate the underwriting rules at runtime for a quote record by using the Insurance Invoke Underwriting Rules connect API.
- **[Track the Results of Underwriting Rule Evaluations](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_track_underwriting_rule_results.htm&release=264.0.0&type=5)**  
    View the history of underwriting rule execution on the Stage Transition Underwriting Evaluations page.

#### See Also

- [Constraint Rules Engine Adoption for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator.htm&release=264.0.0&type=5 "Adopt Constraint Rules Engine (CRE) for insurance quoting to validate complex product configurations with constraint-based logic. This feature is in beta and supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model.")