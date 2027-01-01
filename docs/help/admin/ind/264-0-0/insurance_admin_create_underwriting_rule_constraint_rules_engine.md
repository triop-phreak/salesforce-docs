---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7334d112478a0cf5123d4e918dfcaa521d9e5c029418c497796c1f41f165576
title: Create an Underwriting Rule with Constraint Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_underwriting_rule_constraint_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_underwriting_rule_constraint_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62ee3b3b027ecc4af8514f593d664a3af4deb82f46c78e05a5051644976c1f7b
description: Define an underwriting rule in the root product’s constraint model by using the constraint modeling language (CML). Link the underwriting rule to the CML rule definition by using a rule key.
products:
  - Insurance
release: "264"
---
# Create an Underwriting Rule with Constraint Rules Engine

Define an underwriting rule in the root product’s constraint model by using the constraint modeling language (CML). Link the underwriting rule to the CML rule definition by using a rule key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377252e64">Permission set license</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377252e67">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d377252e64 ">Digital Insurance Product Administration</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d377252e67 ">Allows users to create underwriting rules.</td>

          </tr>
          <tr class="">
            <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d377252e64 ">Industries Stage Management Addon</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d377252e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d377252e103 ">To access objects and interfaces required to configure underwriting rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d377252e103 ">Fulfilment Designer</td>

          </tr>
        </tbody>
      </table>

- Make sure that you [enable Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.insurance_product_configurator_set_up_advanced_configurator.htm&release=264.0.0&type=5 "Set up the Constraint Rules Engine rule engine by creating the ConstraintEngineNodeStatus custom field on Quote Line Item object, updating the InsuranceContext context definition to map the field, and adjusting your procedure plan definition so that Insurance quotes use Constraint Rules Engine.") and that the root product has an active constraint model. See [Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm&language=en_US).
- Create flows to take action when underwriting rules evaluate to true or false.

1. From the App Launcher, find and select **Product Catalog Management**.
2. Select a root product.
3. From the root product details page, click the **Underwriting Rules** tab.
4. Click **New Rule**.
5. Select the object type as **Quote**.
6. If needed, select a record type.
7. Select a stage transition that specifies the object's transition from one state to another if the rule evaluates to true.
    
    For example, a quote can move from the Approved stage to the Issued stage. The Stage Management configuration determines the possible transitions for the selected object type and record type.
8. In Rule Engine Type, select **ConstraintEngine**.
9. Enter a rule name, API name, and description.
10. Select the rule status.
    
    An active rule takes effect during evaluation. The rule engine runs inactive rules, but ignores the results.
11. Check the rule model and auto-generated RuleKey.
    
    Each product has one constraint model. To open the constraint model, click the hyperlink in the Rule Model section. The constraint model version controls the effective dates for the rule.
    
    The RuleKey has the format UW\_\_\[productCode\]\_\_\[transition\]\_\_\[apiName\]. Make note of it to define the rule in the constraint model later.
12. Click **Add Action** to define actions performed when the rule evaluates to true and when it evaluates to false.
    1. Select the rule evaluation type: True or False.
    2. Enter an action name.
    3. In Action Type, select **Automated Flow**.
    4. Enter the Flow Definition API name to trigger the predefined flow.
13. Save your changes.

After saving the rule, define the rule logic in the constraint model by using the RuleKey. The rule uses this format:

`rule(<boolean expression>, "InsuranceUnderwritingRule", <ruleKey>, "True")`

For example:

```
// UnderwritingRules
rule(Auto_Value < 100000, "InsuranceUnderwritingRule", "UW__autoSilver__DraftToSubmitted__AutoValueRule", "True");
```

#### See Also

- [Constraint Rules Engine Adoption for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator.htm&release=264.0.0&type=5 "Adopt Constraint Rules Engine (CRE) for insurance quoting to validate complex product configurations with constraint-based logic. This feature is in beta and supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model.")