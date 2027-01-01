---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d0ab0f22bb8df6be2bbe2268663aee8a8b0fd9a6a22a070d7e58fbfadea681
title: Monitor Decomposition During Fulfillment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_monitor_decomposition_during_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_monitor_decomposition_during_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d5fa64936978cc0de785827908ff6c3378e082dc470532cad5ce9e77db1052e
description: After a user submits an order to Dynamic Revenue Orchestrator (DRO), you can see how products decompose and can spot issues right away.
products:
  - Revenue Cloud
release: "264"
---
# Monitor Decomposition During Fulfillment

After a user submits an order to Dynamic Revenue Orchestrator (DRO), you can see how products decompose and can spot issues right away.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250601e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250601e63 ">To monitor decomposition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250601e63 ">
              <p>DRO Admin User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Fulfillment Manager/Operator</p>
            </td>

          </tr>
        </tbody>
      </table>

The Decomposition Viewer shows how fulfillment order items decompose, so you can validate the correctness of order decomposition and troubleshoot fallout.

1. From the App Launcher, find and select **Dynamic Revenue Orchestrator**.
2. From the app navigation menu, select **Orders**.
3. Click an order, then on the order page, click the **Fulfillment Lines** tab.
    
    The list of order and decomposed products appears. When time-awareness is turned on, the items are sorted by product and time segment. Child products grouped under their parent in the bundle hierarchy. The Subaction column identifies the operation applied to an order or decomposed product during decomposition, such as Rollback, Field Amendment, or Start Date Adjustment.
4. To find the product that you want, scroll or enter a term in the Search field, and then perform one of these actions:
    - To see how the product decomposes, or what products decompose to the one you selected, click ![The Cross Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_cross_filter_icn.png).
    - To see the decomposition rule that's in effect, as well as the product's attribute names and field values, click ![The View Rule icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_view_rule_icn.png).
5. To understand the reason for the action on the decomposed product, click ![The Info icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/icons/dro_info_icon.png) in the Action column of a Decomposed Product.
    
    ![The reasons for actions in the fulfillment line items in the Decomposition Viewer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_explainability.png)
    
    Actions are assigned to order products when an order is submitted. The actions required to fulfill the order are listed in the corresponding decomposed product actions. The reasons explain the impact of order products on ‌related decomposed product actions and why decomposition is proceeding in a particular way.
6. To view the order products and enrichment rules that led to the action on the decomposed product, click the links on the Reason for Action window.
    
    Use this information to troubleshoot and optimize your decomposition process.
7. Click **View Orchestration Plan** to see the orchestration plan.