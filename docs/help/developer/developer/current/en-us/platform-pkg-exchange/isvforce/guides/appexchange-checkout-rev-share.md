---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59f3c8db47128f87cae0306352f08cb2c106d044bcb93745f2d7d0f8ce701b39
title: How Is Revenue Shared in AgentExchange Checkout?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-rev-share.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-rev-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdf84dba0e3efdb00309ffc31bd34d421e7778537f052ab8bb8782beaeb195ff
products:
  - AppExchange
---

# How Is Revenue Shared in AgentExchange Checkout?

As a Salesforce partner, you agree to share revenue for every AgentExchange solution that you sell. The revenue that you share with Salesforce depends on the payment type. If the customer pays with a bank transfer, the revenue share is 15%. If the customer pays with a credit card, the revenue share is 15%, plus a $0.30 per transaction fee charged by our payment partner, Stripe. Regardless of the payment type, there’s no minimum revenue share. We also don’t charge setup fees, monthly service charges, or card storage fees.

**Audience:** ISV Partners Using Checkout

To see how revenue sharing works, let’s look at some examples.

|Payment Type|Example|
|------------|-------|
|Bank transfer|You sell an app for $50 per user per month. If a customer buys 10 licenses with a bank transfer, here’s how revenue is shared. <ul><li>The overall transaction amount is $500 per month ($50 per user per month x 10 users).</li><li>The amount shared with Salesforce is $75 per month (15% x $500 per month).</li></ul>|
|Credit card|You sell an app for $1,000 per user per year. If a customer buys five licenses with a credit card, here’s how revenue is shared.<ul><li>The overall transaction amount is $5,000 per year ($1,000 per user per year x 5 users).</li><li>The amount shared with Salesforce is $750.00 per year (15% x $5,000 per year).</li><li>The amount shared with Stripe is $0.30 (1 credit card transaction x $0.30 per transaction fee).</li></ul>|

