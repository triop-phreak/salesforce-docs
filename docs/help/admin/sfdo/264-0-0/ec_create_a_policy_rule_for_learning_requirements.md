---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cdb93aa691ea297e64ba89a29b722dd9ac26e1b9661c2f7b376c0658b492b27
title: Create a Policy Rule for Learning Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_policy_rule_for_learning_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_policy_rule_for_learning_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bb08b3b96a68cf08a16d08abb5a9d077ceecda890b9839651f5bbb5c8057db5
description: Create a policy rule using an expression set in Business Rules Engine (BRE) that can be applied as a learning requirement for a course or program.
products:
  - Education
release: "264"
---
# Create a Policy Rule for Learning Requirements

Create a policy rule using an expression set in Business Rules Engine (BRE) that can be applied as a learning requirement for a course or program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71903e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71903e76 ">To create a policy rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71903e76 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure to complete these prerequisites:

- [Turn on Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_advanced_academic_operations.htm&language=en_US).
- [Turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US).

To create a policy rule:

1. From the App Launcher, find and select **Policy Rules**.
2. Click **New Policy Rule**.
3. Enter a name and an API name for the rule.
4. Select **Student Information System** as the usage type.
5. Select **Learning Rule** as the usage subtype.
6. Select **EduLearningRules** as the context definition.
7. Save your changes.
8. In Policy Rule Versions, select the version name.
9. Click **Open in Policy Rule Builder**.
10. Customize the rule to your requirement.
    
    Use the tools and components in BRE, such as expression sets, decision matrices, and decision tables, to apply advanced logic and automate complex decision-making.
11. Save your changes.
12. Activate the rule version.

See Also:

- [Trailhead: Business Rules Engine](https://trailhead.salesforce.com/content/learn/modules/business-rules-engine)
- [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US)
- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&language=en_US)