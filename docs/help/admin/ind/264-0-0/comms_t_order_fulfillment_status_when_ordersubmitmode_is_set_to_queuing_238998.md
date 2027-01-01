---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c6bf3280ff651e1cb11af5741f332407942c56e027b3e0c9ca8a24225f34d75
title: Order Fulfillment Status When OrderSubmitMode is Set to Queueing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_fulfillment_status_when_ordersubmitmode_is_set_to_queuing_238998.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_fulfillment_status_when_ordersubmitmode_is_set_to_queuing_238998.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d02ba35da7279455b6a34ca7a9de93a59cc248f78abc2e8882fb4c4bfbbca063
description: As an order progresses, the Fulfillment Status field updates to let you know what's happening. The values that appear in that field depend on how your org is set up. This page is for orgs that have the OrderSubmitMode custom setting set to Queueing.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Fulfillment Status When OrderSubmitMode is Set to Queueing

As an order progresses, the **Fulfillment Status** field updates to let you know what's happening. The values that appear in that field depend on how your org is set up. This page is for orgs that have the **OrderSubmitMode** custom setting set to **Queueing**.

Most orgs don't have the **OrderSubmitMode** custom setting to **Queueing**. That setting is for orgs that see many large B2B orders.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The values listed here are typical. They can be slightly different if the order is rejected, amended, or canceled. If you configured the order for decomposition only, then the item moves to the **Decomposed** state.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Typical Fulfillment Status Lifecycle">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d16890e62">

          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d16890e64">
            <p style="margin-bottom:0;">The order is created</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d16890e69">
            <p style="margin-bottom:0;">The order is submitted</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d16890e74">
            <p style="margin-bottom:0;">Decomposition is finished</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d16890e79">
            <p style="margin-bottom:0;">Orchestration plan composition is
              finished</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d16890e84">
            <p style="margin-bottom:0;">The order is activated</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d16890e62 ">
            <p style="margin-bottom:0;">Fulfillment Status
              Label</p>
          </td>
          <td data-label="The order is created" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d16890e64 ">
            <p style="margin-bottom:0;">Draft</p>
          </td>
          <td data-label="The order is submitted" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d16890e69 ">
            <p style="margin-bottom:0;">Submitted</p>
          </td>
          <td data-label="Decomposition is finished" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d16890e74 ">
            <p style="margin-bottom:0;">Submitted for Fulfillment</p>
          </td>
          <td data-label="Orchestration plan composition is finished" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d16890e79 ">
            <p style="margin-bottom:0;">In Progress</p>
          </td>
          <td data-label="The order is activated" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d16890e84 ">
            <p style="margin-bottom:0;">Activated</p>
          </td>
        </tr>
      </tbody>
    </table>