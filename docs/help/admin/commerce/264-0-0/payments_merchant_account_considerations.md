---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 304fb6b2daf6489db77f237eacef6db58c967fe11671ec0562ae5308e019f39c
title: Merchant Account Considerations for Adyen and Stripe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_merchant_account_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_merchant_account_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d50d94cf2a05796ad457638b306700c4059f59bb9039fe3e7d117bea0014a53
description: Before you configure merchant accounts in a B2B Commerce or Pay Now store, understand how your Salesforce org type determines whether you use live or test accounts for Adyen and Stripe.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Merchant Account Considerations for Adyen and Stripe

Before you configure merchant accounts in a B2B Commerce or Pay Now store, understand how your Salesforce org type determines whether you use live or test accounts for Adyen and Stripe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## How Org Type Determines Account Type

Production orgs use live merchant accounts, which process real transactions. Use live accounts in production only. Don't use live accounts for testing or development, except for a few final validation transactions just before you go live.

Non-production orgs, such as Developer Edition orgs and sandboxes, use test merchant accounts. Test accounts don't process real funds.

You can't switch a merchant account between test and live mode, and you can't promote a merchant account from a non-production org to production. Create separate test accounts for your non-production orgs and a live account for your production org.

## Adyen

Adyen uses separate infrastructure for test and live merchant accounts, which is why you can't switch an account between modes.

## Stripe

Salesforce Payments doesn't support Stripe sandbox accounts. To onboard a live Stripe merchant account, provide accurate business and customer information. Test accounts don't require verification, so you can submit any information during onboarding.

#### See Also

- [Salesforce Payments Merchant Accounts and Payment Methods](https://help.salesforce.com/s/articleView?id=commerce.payments_merchacct_pms_overview.htm&release=264.0.0&type=5 "To use Salesforce Payments as your payment service, configure a merchant account and add payment methods to that account. If you are using Payments with a B2B, D2C, or Pay Now store, complete these tasks when you configure store checkout. If you are using Payments independent of any store configuration, complete these tasks from the Payments app.")