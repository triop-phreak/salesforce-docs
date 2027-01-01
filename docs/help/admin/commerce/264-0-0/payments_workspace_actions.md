---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b34b90b6ff845a6c6ff28d02c9800ba97ffe41f15a3e16bd07bf99cb3f244dea
title: Capture and Refund Payments from the Payments Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_workspace_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_workspace_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1c3e535d235f26dde13fcca93ba7f43fc9c5277d0a9e2181b125df88021770
description: Capture and refund credit card purchases from the Payments workspace, instead of going to the payment gateway's dashboard. For example, you can manually capture payments, or process courtesy refunds outside of the return time frame. The available action is determined by the payment status. You can only take actions on payments processed by Stripe or Adyen.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Capture and Refund Payments from the Payments Workspace

Capture and refund credit card purchases from the Payments workspace, instead of going to the payment gateway's dashboard. For example, you can manually capture payments, or process courtesy refunds outside of the return time frame. The available action is determined by the payment status. You can only take actions on payments processed by Stripe or Adyen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3111e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3111e59 ">To perform tasks in the Payments app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3111e59 ">Payments administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. In the Payments app, select **Payments Workspace**.
2. Select an action from the dropdown menu at the end of the entry, or click the payment intent number and select Capture or Refund on the record page.
    
    Capture is available only if you enabled manual capture for your store, and the payment status is Authorized.
    
    ![Capture a payment in the Payments workspace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_capture_action.png)
    
    Refund is available only if the payment status is Succeeded.
    
    ![Refund a payment in the Payments workspace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_refund_action.png)
3. Complete the action from the confirmation page that opens.
    
    ![Capture and refund confirmation pages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_action_modals.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_note.png)

Note Captures and refunds from the Payments workspace are not automatically synced to downstream systems, like order management systems, including Salesforce Order Management, or enterprise resource systems. To keep these systems synchronized, subscribe to [Salesforce Payments Event Notifications,](https://help.salesforce.com/s/articleView?id=commerce.payments_event_notifications.htm&language=en_US) and use them to build custom business logic.

#### See Also

- [Payments Timeline to Track Processing](https://help.salesforce.com/s/articleView?id=commerce.payments_timeline.htm&language=en_US)