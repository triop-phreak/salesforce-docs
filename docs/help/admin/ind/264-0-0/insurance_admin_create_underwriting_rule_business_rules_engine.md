---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7e6122200c0655eaf55b63b24642397481e366e9dffb650ea8ca9d0f1c8372e
title: Create an Underwriting Rule with Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_underwriting_rule_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_underwriting_rule_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 528ee001e8d78ff6bfe9808b6f4453fbace24e10a45f1bafe505851337b9c55b
description: Define an underwriting rule with conditions that the Business Rules Engine evaluates. Specify up to five conditions per rule, and configure actions for both true and false evaluations.
products:
  - Insurance
release: "264"
---
# Create an Underwriting Rule with Business Rules Engine

Define an underwriting rule with conditions that the Business Rules Engine evaluates. Specify up to five conditions per rule, and configure actions for both true and false evaluations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71175e64">Permission set license</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71175e67">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d71175e64 ">Digital Insurance Product Administration</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d71175e67 ">Allows users to create underwriting rules.</td>

          </tr>
          <tr class="">
            <td data-label="Permission set license" class="slds-cell-wrap" style="vertical-align:top;" headers="d71175e64 ">Industries Stage Management Addon</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71175e103">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71175e103 ">To access objects and interfaces required to configure underwriting rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71175e103 ">Fulfilment Designer</td>

          </tr>
        </tbody>
      </table>

To take action when underwriting rules evaluate to true or false, create the relevant flows before you define the rules.

1. From the App Launcher, find and select **Product Catalog Management**.
2. Select a root product.
3. From the root product details page, click the **Underwriting Rules** tab.
4. Click **New Rule**.
5. Select the object type as **Quote**.
6. If needed, select a record type.
7. Select a transition step that specifies the object's transition from one state to another if the rule evaluates to true.
    
    For example, a quote can move from the Approved stage to the Issued stage. The Stage Management configuration determines the possible transitions for the selected object type and record type.
8. In Rule Engine Type, select **BusinessRuleEngine**.
9. Enter a name and description for the underwriting rule.
10. Select the rule status. The rule engine runs only the active rules.
11. Select a start and end date.
12. Click **Next**.
13. Make sure that the Root Product matches the product you're creating the rules for.
14. In Scope, click **Search Products** and select a product in the root product hierarchy. For example, if the hierarchy includes Auto and Driver, you can set the scope to either Auto or Driver. If the scope is Driver, you can define rule conditions for Driver and its direct ancestors in the product hierarchy.
15. Specify the rule conditions.
    1. In Value, select a product. This field includes the product selected in Scope and its direct ancestors in the root product hierarchy.
    2. To define criteria against the attributes of the product selected in Value, click **Add Attribute**. Each rule supports up to 5 conditions and 5 sub-conditions. Only the AND operator is supported between conditions. The rule runs only when all the conditions are met.
    3. Click **Add Field** to define criteria against the context fields. The context fields are retrieved from the context definition linked to the rule library.
16. Click **Next**.
17. Click **Add Action** to define actions performed when the rule evaluates to true and when it evaluates to false.
    1. Select the rule evaluation type: True or False.
    2. Enter an action name.
    3. In Action Type, select **Automated Flow**.
    4. Enter the Flow Definition API name to trigger the predefined flow.
18. Save your changes.