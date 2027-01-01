---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22d95098c1eec760681cc3f6fa062ddf25252aec29212a0669eaf8f77452ce59
title: Activate a Rule Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_actvt_rule_grp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_actvt_rule_grp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ee9f833d13539c13e63fbb92f68dd063e44d82887f3c535ac061d5bcec85ece
description: By activating a rule group, you lock it to restrict editing existing rules and adding new ones.
products:
  - Insurance
release: "264"
---
# Activate a Rule Group

By activating a rule group, you lock it to restrict editing existing rules and adding new ones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d330305e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d330305e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Activate a rule group when the claim workflow rules are ready for execution. Once activated, you cannot edit existing rules or add new ones. To make rule changes, you must deactivate the rule group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Activation applies to the entire rule group. It doesn’t impact the active or inactive status of individual rules within the group.

1. From the root product details page, click the **Claim Workflow Rules** tab. Depending on your organization’s configuration, this tab may have a different label.
2. Expand the rule group you want to activate, and then click **Activate**.