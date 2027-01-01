---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf30e9eb16631463572bfa65594053147df6c6727489a872e759b7c3baad06a3
title: Configuring Values for Status and Order Status Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_values_for_status_and_order_status_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_values_for_status_and_order_status_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910932a9c83eb0ffa6502ae1a245217422a5265257b16f0b0bfa8a055cad92a2
description: When you create an order and submit it to Order Management for processing, the status of the order is changed to "In Progress". When you create a subsequent order on the same asset while the first order is still in progress, the changes made in the first order are stacked into the second order. For example, if the subsequent order is scheduled and submitted after the original order is completed, it can include the changes from the order in progress. This is achieved through a flexible FDO check so that additional Order Status values are considered when looking for FDOs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuring Values for Status and Order Status Fields

When you create an order and submit it to Order Management for processing, the status of the order is changed to "In Progress". When you create a subsequent order on the same asset while the first order is still in progress, the changes made in the first order are stacked into the second order. For example, if the subsequent order is scheduled and submitted after the original order is completed, it can include the changes from the order in progress. This is achieved through a flexible FDO check so that additional Order Status values are considered when looking for FDOs.

In Asset to Order FDO MACD flow, Order's Status and OrderStatus\_\_c fields query for a previously created MACD order. The query uses the following values:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69715e35">
            <p style="margin-bottom:0;">Field</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69715e41">
            <p style="margin-bottom:0;">Values in Query</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e35 ">
            <p style="margin-bottom:0;">Status</p>
          </td>

          <td data-label="Values in Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e41 ">
            <p style="margin-bottom:0;">Draft</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e35 ">
            <p style="margin-bottom:0;">OrderStatus__c</p>
          </td>

          <td data-label="Values in Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e41 ">
            <p style="margin-bottom:0;">Ready To Submit,Queued</p>
          </td>

        </tr>
      </tbody>
    </table>

The FDOStatuses setting lets you configure the possible list of values for Status and OrderStatus\_\_c fields.

**Format**

The value for the status FDOStatuses is a semicolon-separated list of fields and their corresponding values:

`<FieldAndValue>;<FieldAndValue>`

To specify only one FieldAndValue, you need not use a semi-colon. Each FieldAndValue is an expression in this format:

`<Field>=<Comma-separated-values>`

**Examples**

The following table lists FDOStatus values for various use cases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69715e131">
            <p style="margin-bottom:0;">Example</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69715e137">
            <p style="margin-bottom:0;">Value for&nbsp;FDOStatuses</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e131 ">
            <p style="margin-bottom:0;">To add Active to the list of values&nbsp;for an order's Status field and leave the values for OrderStatus__c unchanged</p>
          </td>

          <td data-label="Value for&nbsp;FDOStatuses" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e137 ">
            <p style="margin-bottom:0;">Status=Draft,Active</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e131 ">
            <p style="margin-bottom:0;">To add&nbsp;In Progress&nbsp;to the list of values&nbsp;for Order's OrderStatus__c field and leave the values for Status unchanged</p>
          </td>

          <td data-label="Value for&nbsp;FDOStatuses" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e137 ">
            <p>OrderStatus__c=Ready to Submit,Queued,In Progress.</p>
            <p style="margin-bottom:0;">Specify all values, including the default value, because the setting completely overrides the default value. To add a new OrderStatus__c value, specify the default values in addition to the new value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e131 ">
            <p style="margin-bottom:0;">To add Active to Status and add In Progress to the OrderStatus__c field</p>
          </td>

          <td data-label="Value for&nbsp;FDOStatuses" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e137 ">
            <p style="margin-bottom:0;">Status=Draft,Active;OrderStatus__c=Ready to Submit,Queued,In Progress</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e131 ">
            <p style="margin-bottom:0;">To use default behavior</p>
          </td>

          <td data-label="Value for&nbsp;FDOStatuses" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e137 ">
            <p style="margin-bottom:0;">Do not configure the property.</p>
          </td>

        </tr>
      </tbody>
    </table>

In CME, the CPQ Order Status field (API Name: vlocity\_cmt\_\_OrderStatus\_\_c) includes values such as Ready To Submit, In Progress, Activated, Cancel Requested, Cancelled, Completed and so on. See [Order Statuses in CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_order_statuses_in_cpq.htm&type=5&language=en_US).

The OM Fulfilment Status field (API Name: vlocity\_cmt\_\_FulfilmentStatus\_\_c) includes values such as Draft, In Progress, Activated, and so on.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

DO NOT customize the Order Status or Fulfilment Status fields to extend the picklist values for your custom project values. Instead, create a custom field with the required milestones as picklist values. See