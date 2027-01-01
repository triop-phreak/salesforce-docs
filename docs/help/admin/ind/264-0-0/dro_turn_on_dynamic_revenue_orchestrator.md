---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d8f275bf8b92bdd4923d211fd69fde30c802d44e8e6abc4719e60151c39f08
title: Turn On Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_turn_on_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 734c7d9ea3a3408c48fe96d034e4faca4b4e250b1753568dd4df219003a519bb
description: You must turn on Dynamic Revenue Orchestrator so that your org is prepared to use it for fulfillment.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Dynamic Revenue Orchestrator

You must turn on Dynamic Revenue Orchestrator so that your org is prepared to use it for fulfillment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71948e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71948e71 ">To turn on Dynamic Revenue Orchestrator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71948e71 ">
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

Don’t turn on Dynamic Revenue Orchestrator unless you’re a Revenue Cloud customer. When you turn on Dynamic Revenue Orchestrator, you also enable Revenue Cloud, if it's not already enabled.

1. From Setup, in the Quick Find box, enter Dynamic Revenue Orchestrator Settings and select it.
2. Switch on Dynamic Revenue Orchestrator.

Select the fulfillment user. See [Create Fulfillment Users for Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_add_a_fulfillment_user.htm&release=264.0.0&type=5 "During fulfillment, Dynamic Revenue Orchestrator (DRO) uses the permissions associated with the fulfillment user rather than those of the user who submits an order. You can specify a different user for certain orchestration tasks, but generally, the permissions default to the fulfillment user. Select the fulfillment user from the Dynamic Revenue Orchestrator Settings pane.")