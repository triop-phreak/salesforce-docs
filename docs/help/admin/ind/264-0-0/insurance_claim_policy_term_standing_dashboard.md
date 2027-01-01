---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a52911b910c4f87c293e981d7de2ddb283bbef3b8e03a930ec660c6f5ca3fb39
title: View the Financial Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_policy_term_standing_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_policy_term_standing_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3508313514fbcc5d9d5f19d5e711cfa6afcbe0877e201c23a0fc4c0407fb46c
description: View real time financial data for specific coverage.
products:
  - Insurance
release: "264"
---
# View the Financial Dashboard

View real time financial data for specific coverage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128080e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d128080e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Claim Financials tab and open a claim coverage.
4. A side panel opens, displaying the financial dashboard with two sections: Overall Loss Summary and Current Limit Standings.
    
    - **Overall Loss Summary:** This summary shows the pending and processed amounts for loss items. Any Claim Coverage Policy Detail (CCPD) record that isn’t marked as Canceled or Paid is considered pending, while a CCPD with a Paid status is considered processed. The information is presented in a donut chart.
    - **Current Limit Standings:** This section shows the total limit, remaining balance, consumed amount, and pending amounts for deductibles, copays, limit currency, and out-of-pocket maximums for each scope. The scopes include Claims, Claim Coverage, Policy, and Policy Coverage for a CCPD record.
    
    When hierarchical limit processing is enabled and you select a child coverage, Current Limit Standings also shows currency and count limits from parent and higher-level coverages. These hierarchical limits are prefixed with the coverage name (for example, "General Liability Coverage : General Liability Limit"). After you process a payment, the consumed amounts update at every level in the hierarchy.