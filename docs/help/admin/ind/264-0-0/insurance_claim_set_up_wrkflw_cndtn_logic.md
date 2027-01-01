---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33a6c1f89497343e81fe189e9a7a2e5ada9e5a88e487c627dbc98ecf08ec0f56
title: Define Condition Logic for Claim Workflow Rule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_set_up_wrkflw_cndtn_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_set_up_wrkflw_cndtn_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68cb9a72778e920254c8ec9a5dd571ebd33d81cfc55172c3fd665e6b9f5a6a5b
description: Specify which claim workflow rules must evaluate to true for a claim to transition to the target stage by defining condition logic.
products:
  - Insurance
release: "264"
---
# Define Condition Logic for Claim Workflow Rule Groups

Specify which claim workflow rules must evaluate to true for a claim to transition to the target stage by defining condition logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83253e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d83253e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Configure logical expressions in the Condition Logic field by using sequence numbers and operators. You can use sequence numbers to determine which rules to execute, and logical operators (AND, OR) to define how the conditions are evaluated. For example, in the expression (1 AND 2) OR 3, the quote transitions to the next stage if both rule 1 and rule 2 evaluate to true, or if rule 3 evaluates to true. The quote transitions to the next stage only if the condition logic is satisfied.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Make sure that active claim workflow rules in a rule group have a condition logic expression. A blank expression causes a runtime error during rule evaluation.

1. On the root product details page, click the **Claim Workflow Rules** tab. Depending on your organization’s configuration, this tab may have a different label.
2. Expand the rule group that you want to configure.
3. In Condition Logic, add a logic expression by using the logical operators (AND, OR), and sequence numbers of the rules in the group.