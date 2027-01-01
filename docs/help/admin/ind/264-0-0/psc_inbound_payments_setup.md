---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bba31a2fb1d6bd8d237e6596d7537300767c12d300323fc0ac88f42019c783f
title: Set Up Inbound Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49172804304cfe9b8954411db4128f6e8b17a3e523e5452ffa95d3ab1711ac95
description: Configure licenses, org preferences, access, and Experience Cloud components so that agency employees can process fees and constituents can pay them.
products:
  - Public Sector
release: "264"
---
# Set Up Inbound Payments

Configure licenses, org preferences, access, and Experience Cloud components so that agency employees can process fees and constituents can pay them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete these tasks in order. Turn on the org preferences first, because the Inbound Payments setting stays unavailable until the billing prerequisites are complete. Then assign access, define your services and fees, and configure the constituent payment experience.

Inbound Payments depends on Salesforce Payments and Revenue Cloud Billing. Before you start, turn on Salesforce Payments by using the Commerce Setup Assistant. For more information, see [Enable Salesforce Payments with the Commerce Setup Assistant](https://help.salesforce.com/s/articleView?id=commerce.payments_automated_setup.htm&type=5&language=en_US).

1. [Turn On GraphQL API Access Controls for Portal Users](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_graphql_access.htm&release=264.0.0&type=5 "Allow GraphQL queries for portal users so that Inbound Payments pages in Experience Cloud return eligible fees.")
2. [Configure Billing and Payment Preferences](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_billing_prefs.htm&release=264.0.0&type=5 "Turn on the billing settings that Inbound Payments requires, and then turn on Inbound Payments for your org.")
3. [Assign Permission Set Licenses and Permission Sets for Inbound Payments](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_permissions.htm&release=264.0.0&type=5 "Give admins, agency employees, and constituents the access that they need to configure payments, process fees, and pay fees.")
4. [Define Services and Fees in Product Catalog](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_services_fees.htm&release=264.0.0&type=5 "Define the services that your agency offers and the fees that your agency collects.")
5. [Configure Regulatory Transaction Fees for Invoicing](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_field_security.htm&release=264.0.0&type=5 "Secure the financial fields on the Regulatory Transaction Fee object for external users, and add the payment fields to your page layouts.")
6. [Configure Inbound Payments in Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_experience_cloud.htm&release=264.0.0&type=5 "Add the payment experience to your Licenses and Permits site so that constituents can pay fees online.")
7. [Review the Eligible Fee List View](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_fee_list_view.htm&release=264.0.0&type=5 "Review the preconfigured list view that shows which fees constituents can pay.")
8. [Share Records with Constituent Users](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_share_records.htm&release=264.0.0&type=5 "Share Regulatory Transaction Fee and Invoice records with constituent users so that they can see and pay their fees.")

- **[Turn On GraphQL API Access Controls for Portal Users](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_graphql_access.htm&release=264.0.0&type=5)**  
    Allow GraphQL queries for portal users so that Inbound Payments pages in Experience Cloud return eligible fees.
- **[Configure Billing and Payment Preferences](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_billing_prefs.htm&release=264.0.0&type=5)**  
    Turn on the billing settings that Inbound Payments requires, and then turn on Inbound Payments for your org.
- **[Assign Permission Set Licenses and Permission Sets for Inbound Payments](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_permissions.htm&release=264.0.0&type=5)**  
    Give admins, agency employees, and constituents the access that they need to configure payments, process fees, and pay fees.
- **[Define Services and Fees in Product Catalog](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_services_fees.htm&release=264.0.0&type=5)**  
    Define the services that your agency offers and the fees that your agency collects.
- **[Configure Regulatory Transaction Fees for Invoicing](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_field_security.htm&release=264.0.0&type=5)**  
    Secure the financial fields on the Regulatory Transaction Fee object for external users, and add the payment fields to your page layouts.
- **[Configure Inbound Payments in Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_experience_cloud.htm&release=264.0.0&type=5)**  
    Add the payment experience to your Licenses and Permits site so that constituents can pay fees online.
- **[Review the Eligible Fee List View](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_fee_list_view.htm&release=264.0.0&type=5)**  
    Review the preconfigured list view that shows which fees constituents can pay.
- **[Share Records with Constituent Users](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_share_records.htm&release=264.0.0&type=5)**  
    Share Regulatory Transaction Fee and Invoice records with constituent users so that they can see and pay their fees.