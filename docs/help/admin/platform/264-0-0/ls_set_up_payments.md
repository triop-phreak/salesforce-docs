---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20850a6a1661bc84beeae40216e20679a9e9f7f67746d83730ddeedd3669a2cd
title: Set Up Payments in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cefd9f222d96a4f63204b3e2da39dcb8479aaa47ae00019d28a275c14fb3c96
description: Streamline appointment bookings with the ability to pay for service appointments. Salesforce Scheduler uses Salesforce Payments to integrate payments into inbound and outbound appointment booking flows.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Payments in Salesforce Scheduler

Streamline appointment bookings with the ability to pay for service appointments. Salesforce Scheduler uses Salesforce Payments to integrate payments into inbound and outbound appointment booking flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For combinations of work types and service territories, turn on payments and then configure rates for appointments. Depending on the type of appointment, payment flows vary in these ways:

- Outbound appointments: When booking appointments, Salesforce Scheduler generates a payment link. Your customer service representative can share this link with customers for payment. Salesforce Scheduler also provides email templates to send customers the payment link.
- Inbound appointments: When booking appointments, your customers can pay for them.

These topics describe how to set up payments.

- **[Considerations for Using Payments](https://help.salesforce.com/s/articleView?id=platform.ls_payments_considerations.htm&release=264.0.0&type=5)**  
    Before you use payments, keep these considerations in mind.
- **[Before You Begin](https://help.salesforce.com/s/articleView?id=platform.ls_payments_before_you_begin.htm&release=264.0.0&type=5)**  
    Before you turn on payments in Salesforce Scheduler, set up Salesforce Payments.
- **[Turn On Payments](https://help.salesforce.com/s/articleView?id=platform.ls_payments_turn_on.htm&release=264.0.0&type=5)**  
    Enable payments in your Salesforce org to enable paid service appointments.
- **[Customize Payment Link Expiry](https://help.salesforce.com/s/articleView?id=platform.ls_payments_customize_link_expiry.htm&release=264.0.0&type=5)**  
    Set the number of minutes after which a payment link expires.
- **[Set the Payment Method Set Key](https://help.salesforce.com/s/articleView?id=platform.ls_payments_method_set_key.htm&release=264.0.0&type=5)**  
    When booking a paid appointment, Salesforce Scheduler uses the specified payment method set to show payment options.
- **[Configure Rate Cards](https://help.salesforce.com/s/articleView?id=platform.ls_payments_rate_cards_configure.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler determines the price of a service appointment using its related work types and service territories. To set prices for service appointments, select combinations of work types and service territories and then set their base price.

#### See Also

- [Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.payments_product_intro.htm&language=en_US)