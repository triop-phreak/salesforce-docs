---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdd01dc8416f05fbfaa69e7862af8211771ae840bf058d308920b5082571d397
title: Data Model Extensions for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_data_model_extensions_for_mobile_subscriptionmanagement_65875.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_data_model_extensions_for_mobile_subscriptionmanagement_65875.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c117c40fec1bc74e6ea922ec309f84b01e7f041440bcef270300356aa3e94230
description: Some extensions to the Communications data model are used and extended in Multiplay Subscription Management.
products:
  - Communications
release: "264"
---
# Data Model Extensions for Multiplay Subscription Management (Managed Package)

Some extensions to the Communications data model are used and extended in Multiplay Subscription Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36643e52">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36643e58">
              <p style="margin-bottom:0;">Fields</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36643e64">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Customer Since Date</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Date when the account first became a customer. For example, when the account purchased their first product or service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Fraud</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Indicates whether the customer is involved in or experiencing fraudulent activity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Fraud Reason</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Captures the reason of the account being fraud.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Account Hold</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">ID of the Asset that is suspended.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Hold Reason</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Captures the reason for suspension of the entity which can be asset, subscription, order or account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Hold Reason Comments</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Comments further explaining the reason for the hold.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Hold Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Indicates the type of hold placed on the account or subscription. The hold type differentiates which business processes are restricted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">ID of the Order that is suspended.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Subscription</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">ID of the Subscription that is suspended.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Service Identifier</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Unique identifier of the service used by the customer.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Fraud</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Indicates whether the customer is involved in or experiencing fraudulent activity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Customer Interaction Topic</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Outcome</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Captures the outcome or the end result of the customer interaction topic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Process Name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Captures the guided process that has created the customer interaction topic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Reason</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Records the reason of the outcome.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Subscription</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">ID of the Subscription related to the customer interaction topic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Customer Originated By</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Contact on the order’s account who originated the order</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Delivery Method</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Identifies the method of delivery for the order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Effective Total: Base One Time Charges</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Roll up of the one-time charges of the order items before applying adjustments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Effective Total: Base Recurring Charges</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Roll up of the recurring charges of the order items before applying adjustments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Order Notes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Captures additional comments about the order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Reason</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Customer’s reason for the order. Valid values are dependent on the chosen Order Type value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Order Product</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Base One Time Charge</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Holds the one-time charge of the order item before applying overrides and adjustments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Base Recurring Charge</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Holds the recurring charge of the order item before applying overrides or adjustments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Service Identifier</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Unique identifier of the service used by the customer.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d36643e52 ">
              <p style="margin-bottom:0;">Subscription</p>
            </td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Old MSISDN</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Stores the previous phone number of the Subscription.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e58 ">
              <p style="margin-bottom:0;">Service Identifier</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36643e64 ">
              <p style="margin-bottom:0;">Unique identifier of the service used by the customer.</p>
            </td>

          </tr>
        </tbody>
      </table>

For more details about the data model, see