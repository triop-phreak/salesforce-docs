---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00488cd39c33fc148388225613524e48a87c06d07428808e78cd1299b842181f
title: Turn On Task Linking to Step Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_turn_on_feature_to_link_task_to_step_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_feature_to_link_task_to_step_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e58787a11189e80c11152b93ef48aa7c2fc9437f383388f1aac81601ce8b479
description: Salesforce tasks are linked to fulfillment steps. Enable the linking of a Salesforce task to a fulfillment step source.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Task Linking to Step Source

Salesforce tasks are linked to fulfillment steps. Enable the linking of a Salesforce task to a fulfillment step source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93396e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93396e43 ">To turn on the Link Task to Step Source feature:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93396e43 ">
              <p style="margin-bottom:0;">System Administrator profile</p>
            </td>
          </tr>
        </tbody>
      </table>

By linking the task to the step source, users can see the activity details for the entire fulfillment order in one place, without going to individual steps. For example, if a fulfillment order consists of multiple manual tasks, the activities of each task is shown at the order level. The activity details include information on all upcoming and overdue tasks related to the fulfillment order.

1. From Setup, in the Quick Find box, enter Dynamic Revenue Orchestrator Settings and select it.
2. Turn on Link Task to Source Step.

#### See Also

- [Monitor Decomposition During Fulfillment](https://help.salesforce.com/s/articleView?id=ind.dro_monitor_decomposition_during_fulfillment.htm&release=264.0.0&type=5 "After a user submits an order to Dynamic Revenue Orchestrator (DRO), you can see how products decompose and can spot issues right away.")