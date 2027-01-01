---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e7dc8d6c740f5d7b6b244675795cbf5d5df46ece6e9aa5cb94ab0e65be213ab
title: Billing Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_billing_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_billing_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d75890871bcd8d32be2e6a336d1c9b492b048393172e87429c75ef86eff6b705
description: ​Salesforce Industries Communications, Media, and Energy does not include a billing engine, but ​Salesforce Industries Communications, Media, and Energy can access, report, and analyze billing data. The Vlocity Billing Management module aggregates billing data across multiple billers on a schedule. For example, you can call the information up when a call comes in or schedule a monthly data load. Reporting can store bills, bill line items, and Omnistudio Data Mapper data.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Billing Management

​Salesforce Industries Communications, Media, and Energy does not include a billing engine, but ​Salesforce Industries Communications, Media, and Energy can access, report, and analyze billing data. The Vlocity Billing Management module aggregates billing data across multiple billers on a schedule. For example, you can call the information up when a call comes in or schedule a monthly data load. Reporting can store bills, bill line items, and Omnistudio Data Mapper data.

You can create new payment methods and payment types. A payment method is how a customer compensates a seller for products and services. A payment type is a category to which a payment method belongs.

- **[Billing Management Overview](https://help.salesforce.com/s/articleView?id=ind.comms_billing_management_overview.htm&release=264.0.0&type=5)**  
    Vlocity does not include a billing engine, but Vlocity can access, report, and analyze billing data. Prebuilt processes and the Vlocity data model interact with billing data. The Vlocity Billing Management module, not an engine, aggregates billing data across multiple billers. Billing Management aggregates billing data on a schedule.
- **[Configure Payment Methods](https://help.salesforce.com/s/articleView?id=ind.comms_configure_payment_methods.htm&release=264.0.0&type=5)**  
    The Payment Method object stores credit card or other payment processing information for an account. You can configure the card and bank account types available for selection when adding new payment methods.
- **[Configure Payment Adjustments](https://help.salesforce.com/s/articleView?id=ind.comms_configure_payment_adjustments.htm&release=264.0.0&type=5)**  
    Payment adjustments allow a customer service representative to request an adjustment to a customer's billing statement, for example, when a customer disputes a prior billing or has a product issue. After the adjustment is approved, it can be sent to the client's billing system for processing. You can also use the Payment Adjustment object to register a client's payment independent of any dispute.
- **[Remove Billing Data](https://help.salesforce.com/s/articleView?id=ind.comms_remove_billing_data.htm&release=264.0.0&type=5)**  
    To prevent billing information from taking up too much storage in your org, use the Billing Data Trim setting to purge old billing statements.