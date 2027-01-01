---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 160d136b4e22b0685c0705491bc9e307c718230b10d807d27e638431e310d4af
title: Disable Decision Explanations for Expression Set Version Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/disable_decision_explainer_for_a_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.disable_decision_explainer_for_a_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfaafc4f130d8ca43532d0f511534334ceacfe5730cf6322aaacf1705cd7af71
description: To remove the explainability message templates assigned to an expression set version step, open the version in Expression Set Builder and deselect Show decision explanation for the step. You can disable decision explanations for expression set version steps only if the version is inactive.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Disable Decision Explanations for Expression Set Version Steps

To remove the explainability message templates assigned to an expression set version step, open the version in Expression Set Builder and deselect Show decision explanation for the step. You can disable decision explanations for expression set version steps only if the version is inactive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Industries clouds that have Business Rules Engine and Decision Explainer enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22421e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22421e69 ">To prevent showing decision explanations to external users for specific expression set
              version steps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22421e69 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

1. Open the expression set version for which you want to disable showing decision explanations for specific steps.
    
    For more information, see [Open an Expression Set Version in Expression Set Builder](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&release=264.0.0&type=5 "Learn how to clone an expression set, open an expression set version in the builder, and deactivate an expression set version.").
2. Select the step on the Expression Set Builder canvas.
3. To open the Element Details panel for the step, click ![Element details icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/elements_panel_icon.png).
4. Deselect **Show decision explanation**.
    
    ![Element details panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/disable_decision_exp_step.png)
5. Save your changes.