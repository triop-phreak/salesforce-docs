---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15ed6762a9b80178e6ada73e914bf64011bcce409ac0053140d26c10a3ac72b2
title: Activate a Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/activate_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.activate_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 052ac5ca6c0092e9080bbb0ccc1363b17b6d6fd400f940664ace8a7650d407c4
description: You can use decision tables in expression sets in Business Rules Engine, and in flows only when the decision tables are active.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Activate a Decision Table

You can use decision tables in expression sets in Business Rules Engine, and in flows only when the decision tables are active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12813e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12813e67 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12813e67 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12813e67 ">To run decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12813e67 ">
              <p>Rule Engine Designer </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note If you use decision tables as part of Loyalty Management or Rebate Management, see [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note You can activate decision tables created by only you in your org.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)

Warning During an activation or refresh action, any ongoing data modifications on the underlying sObject data may not be integrated. To ensure the decision table incorporates the complete and latest configuration, trigger a Refresh action after all updates to the source sObject data are completed.

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. From the list of lookup tables, select the decision table that you want to activate.
4. Activate the decision table.

![activate a decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/dt_activate.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note A decision table can take several minutes to get activated. Activating a decision table for the first time triggers a full refresh to populate all rows. Subsequent refreshes are incremental where possible.

#### See Also

- [_Salesforce Help_: Call a Lookup Table from an OmniScript](https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_omniscripts.htm&release=264.0.0&type=5 "To call a lookup table that has at least one active version from an Omniscript, and to return the specified matrix’s results to the Omniscript, use the Decision Matrix Action.")
- [_Salesforce Help_: Call a Lookup Table from an Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_integration_procedure.htm&release=264.0.0&type=5 "To call a lookup table from an Integration Procedure, and return the specified matrix’s results to the Integration Procedure, use the Decision Matrix Action.")