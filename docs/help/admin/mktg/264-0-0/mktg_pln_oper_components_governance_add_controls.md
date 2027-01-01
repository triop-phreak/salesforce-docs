---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40f3dae039517bbcc74f6d809e187c37ba5aa5234863b0bd58ec0c016f5f7b48
title: Add Compliance Controls for Governance in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_components_governance_add_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_governance_add_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c900ccd73ca6e086d3cff4b7ee2842d394648d90e6cb16b21619e849d8de933
description: Marketing Planning and Operations supports only manual compliance controls, not automated validations. After you create a control and activate a version of it, the marketing team can add it as a review on their marketing work.
products:
  - Marketing
release: "264"
---
# Add Compliance Controls for Governance in Marketing Planning and Operations

Marketing Planning and Operations supports only manual compliance controls, not automated validations. After you create a control and activate a version of it, the marketing team can add it as a review on their marketing work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70128e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70128e69 ">To create and activate compliance controls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70128e69 "><span>Marketing Planning and Operations</span> Compliance Admin permission set group</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_tip.png)

Tip Create and activate your compliance controls from the Compliance Controls list view, accessible on the App Launcher.

1. Create a manual compliance control.
    
    See [Create a Non-Validation Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_nonvalidation_controls_setup.htm&language=en_US).
2. Add a version to the control, and then set the version to active.
    
    A control is available to the marketing team only after it has an active version. See [Activate a Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_activate.htm&language=en_US).

After you activate a control, the marketing team can add it as a review on a campaign, marketing program, or marketing tactic.

#### See Also

- [_Salesforce Help:_ How Compliance Reviews Work](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_governance_mandatory_rules.htm&release=264.0.0&type=5 "A compliance review applies to marketing work in one of two ways. Someone requests a review for a specific piece of work, or a company requires a control across a whole category of work. Either way, the owner sends the review requests, and each review goes to a reviewer, who checks the work and notes whether it passes. Each record then rolls up its reviews into one overall compliance status.")
- [_Salesforce Help:_ Create Rules for Mandatory Controls](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_governance_mandatory_controls_rules.htm&release=264.0.0&type=5 "A company can require compliance controls across a whole category of marketing work. A mandatory compliance rule captures that requirement and applies controls to a type of work. When someone creates work that matches an active rule, that work gets its required reviews automatically.")