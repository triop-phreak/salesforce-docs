---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 289df0680190c543fbfe991a8b619b1de3a00eb15079575c7efe536dd607e0d0
title: View Payment Information for an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_view_payment_information_for_an_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_view_payment_information_for_an_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b94cc5363c7752c0bcbd23122d71e872cb012f242f20c8a3ce806044a6631df
description: The order payment summary provides a single view of all payment transactions for an order.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# View Payment Information for an Order

The order payment summary provides a single view of all payment transactions for an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the Navigation bar, open the Order Payments Summaries list view page.
2. Select the order payment method for the associated order summary.
    
    You can also open an order payment summary directly from the associated order summary.
3. View the information on the Order Payment Summary page.
    
    ![The order payment summary details tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/order_payment_summary_details.png)
    
    For direct debit payment methods such as ACH, BECS, BACS, check the payment status to ensure it's set to Processed before processing an order. If the payment is processed then the funds are available.
4. To see more detail about a payment, click the record links on the Details tab.
5. To see detailed information for payment authorizations, transactions, and refunds, open the Related tab.
    
    ![The order payment summary related tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/order_payment_summary_related.png)
    
    1. To see details for an authorization, select the authorization number from the Authorizations list.
    2. To see details for a payment, select the payment number from the Payments list.
    3. To see details for a refund, select the refund number from the Refunds list.

#### See Also

- [View an Invoice](https://help.salesforce.com/s/articleView?id=commerce.om_view_an_invoice.htm&release=264.0.0&type=5 "Your Salesforce admin determines the timing for invoice generation, for example when the order status changes to fulfilled. Your admin can also integrate invoice generation with third-party ERP systems to automate financial reconciliation.")
- [View a Credit Memo](https://help.salesforce.com/s/articleView?id=commerce.om_view_a_credit_memo.htm&release=264.0.0&type=5 "A credit memo is generated automatically when you process a return for one or more items in an order.")
- [View the Payment Gateway Log](https://help.salesforce.com/s/articleView?id=commerce.om_view_the_payment_gateway_log.htm&release=264.0.0&type=5 "Your customers can use various electronic payment methods when they submit orders from your ecommerce storefront. The Payment Gateway Log stores all the information exchanged between your payment platform and your external payment gateways. When a payment transaction doesn’t complete as expected, you can view the Payment Gateway Log for help with resolving the issue.")