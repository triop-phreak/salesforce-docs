---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72218917adc59c51f84c31e6bf91064119553502102ba3b0252a381c8d2a0027
title: Billing and Payments for Vlocity Insurance Application Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_billing_and_payments_for_vlocity_insuranceapp_suite_4951.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_billing_and_payments_for_vlocity_insuranceapp_suite_4951.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2daa28a491da7b185f3ef7232f3b354cc032f9fc49ee3e91fc5d3eb70d3a7710
description: For monthly or quarterly premium payments, you can now easily perform one-time payments. Also set up direct billing for your premium payments.
products:
  - Insurance
release: "264"
---
# Billing and Payments for Vlocity Insurance Application Suite

For monthly or quarterly premium payments, you can now easily perform one-time payments. Also set up direct billing for your premium payments.

**Where:** This feature is available in the Insurance Application Suite under Property and Casualty Application.

**Why:** Billing and payment business processes make it easier for your policyholders to make timely premium payments. This also lets you track their payments they've made by looking at the Billing Account details.

**How:** This feature is built using an OmniScript that calls Omnistudio Data Mappers and Integration Procedures. You can find the OmniScripts in the OmniStudio OmniScripts Designer mode under:

One-Time Payment

- Type/Subtype: insFSC/PolicyPayment
- Version: LWC-PolicyPayment

Direct Billing

- Type/Subtype: insFSC/setUpDirectBilling
- Version: SetUpDirectBilling

## See Also

- [One-Time Payment for Policy Premium](https://help.salesforce.com/s/articleView?id=ind.insurance_one_time_payment_for_policy_premium.htm&release=264.0.0&type=5 "Policyholder and admin users can now pay monthly or quarterly premiums directly from the policy in the Lex Console. Read on for instructions on how to make a one-time payment.")
- [Direct Billing and Auto Pay](https://help.salesforce.com/s/articleView?id=ind.insurance_direct_billing_and_auto_pay.htm&release=264.0.0&type=5 "Policyholder, agents, and admin users can set up the option of either automatic payments for their insurance premiums or they can have bills sent directly to them and take responsibility of paying it on time.")