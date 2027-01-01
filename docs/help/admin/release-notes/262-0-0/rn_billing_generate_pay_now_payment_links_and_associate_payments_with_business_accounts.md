---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5043336d0037894f60fe3d11d675b19e1b29399ab555dd4daec2d077de557e84
title: Generate Pay Now Links and Associate Payments with Business Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_generate_pay_now_payment_links_and_associate_payments_with_business_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_pay_now_payment_links_and_associate_payments_with_business_accounts.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77a6dcac316315f17424977e4e44d86cb5c120283499e0a4b52a27635e3a9d1d
description: Associate invoice payments with the correct business account by generating Pay Now links. The payment and any saved payment methods are automatically associated with the correct business account in Billing. When customers pay as a guest by using a new payment method, they can save it for future use.
products:
  - Cross Cloud
release: "262"
---
# Generate Pay Now Links and Associate Payments with Business Accounts

Associate invoice payments with the correct business account by generating Pay Now links. The payment and any saved payment methods are automatically associated with the correct business account in Billing. When customers pay as a guest by using a new payment method, they can save it for future use.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To generate Pay Now payment links and associate payments with business accounts, you need the Payment Admin permission set.

**How:** To generate a Pay Now link, clone the Generate Payment link flow from Setup and delete the With Products branch. In the Predefined Amount Payment Link Create Records element of the cloned flow, set IsBusinessAccountPayment to True and populate AccountID with the business account ID by using a Get Records element. To associate payments with the business account, from the App Launcher, find and select **Stores**, click **Buyer Access**, and turn off Self-Registration.

#### See Also

- [_Salesforce Help_: Self Service Billing Portal](https://help.salesforce.com/s/articleView?id=ind.billing_self_service_portal.htm&language=en_US)
- [_Salesforce Help_: Generate a Pay Now Payment Link](https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&language=en_US)
- [_Salesforce Help_: Generate Pay Now Links for Business Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_generate_pay_now_payment_links_for_business_accounts.htm&language=en_US)
- [_Salesforce Help_: Add a Payment Link to a Salesforce Record](https://help.salesforce.com/s/articleView?id=commerce.pay_now_app_integration.htm&language=en_US)