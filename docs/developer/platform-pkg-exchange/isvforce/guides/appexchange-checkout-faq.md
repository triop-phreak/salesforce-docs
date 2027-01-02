---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9a8d54d6cca2b57e82f8900f6f67e477ce17b700545ddee99fcb5c92784ae3a
title: AgentExchange Checkout FAQs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-faq.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-faq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f4b3acadc2cd1a5abbfe666cf06c18794696c32ba8421ca19bb100684201742
products:
  - AppExchange
---

# AgentExchange Checkout FAQs

Find answers to common questions about Checkout.

**Audience:** ISV Partners Using Checkout

## Does AgentExchange Checkout replace the License Management App?

No, Checkout works with the LMA to support the licensing process. When a customer purchases your solution, Checkout creates a license record in the LMA. If a customer edits their subscription on AgentExchange, such as by adding seats, the license record in the LMA automatically updates to reflect those changes.

## How does AgentExchange Checkout affect Trialforce and lead management?

Checkout doesn’t affect your Trialforce configuration or how you manage leads. However, when a customer signs up for a trial using Checkout, the corresponding trial user is listed as Active in the License Management App (LMA).

## Is it better to collect payment information from AgentExchange Checkout customers before or after installation?

Both approaches have advantages. We recommend thinking about your target customers and your business processes, and then deciding. Use this table to guide your decision.

<sfdocstbl><table><col /><col /><col /><col /><thead><tr><th>When is payment information collected?</th><th>What are the advantages of this approach?</th><th>Where are trials managed?</th><th>How does it work?</th></tr></thead><tbody><tr><td><emph>Before</emph> installation</td><td><ul><li><p>Trial lengths are set when you add pricing plans to your listing.</p></li><li><p>Customers can easily transition between trial and paid experiences because you have the info you need to process their order.</p></li></ul></td><td>Stripe</td><td><p>The customer selects a plan and enters payment details before they install the package.</p> <p>AgentExchange creates a subscription in Stripe based on the selected plan, including trial information.</p> <p>Next, a license is created in the partner business org where the package is registered.</p> <p>The trial period is managed in Stripe. When the trial period ends, Stripe charges the credit card directly.</p></td></tr><tr><td><emph>After</emph> installation</td><td><ul><li><p>Trial lengths are set in the License Management App (LMA).</p></li><li><p>Customers can quickly try your solution because they don’t have to provide payment info up front.</p></li><li><p>This option is ideal if your target market includes enterprise customers. These companies often require a purchase approval process when payment details are entered.</p></li></ul></td><td>License Management App (LMA)</td><td><p>Customers buy your solution from the My Installs & Subscriptions page on AgentExchange.</p> <p>A license is created in LMA based on the default license behavior that you set during package registration.</p> <p>The trial period is dictated by the default license behavior that you set.</p> <p>AgentExchange creates a subscription in Stripe when your customer completes the purchase process.</p> <p>When you manage trials in the LMA, keep in mind that customers can’t see your LMA settings. To communicate the trial length, use the Additional Pricing Details field on your listing.</p></td></tr></tbody></table></sfdocstbl>

## Does AgentExchange Checkout support multiple currencies?

Yes. To offer another currency on your listing, go to the Partner Console and add the plan to your listing. When a customer purchases your solution, Checkout charges them in the currency that you specified on the plan. When Stripe transfers the payment to you, it's converted to the currency used by your bank account.

**See Also**  


-   [Add Pricing Plans to Your AgentExchange Checkout Listing](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-add-product.md)

## If I use AgentExchange Checkout to sell my solution, do customers have to purchase from AgentExchange?

Yes, purchases must occur on AgentExchange and are subject to revenue sharing per your Salesforce partnership agreement. Also, if the transaction is processed another way, Checkout can’t associate the purchase with your solution or provision licenses with the License Management App (LMA).

## Can my customer switch to another AgentExchange Checkout payment plan?

Yes, you can switch the customer to another plan in Stripe. The new plan takes effect at the start of the next billing period. If you want the change to take effect immediately, cancel the current plan in Stripe and ask the customer to purchase the new plan from your listing.

## If a customer's credit card payment is declined in AgentExchange Checkout, does their license become inactive?

In your Stripe settings, you determine what happens when a credit card is declined. You can retry the payment or deactivate the subscription. If you deactivate the subscription, the license becomes inactive.

## How does billing work when AgentExchange Checkout customers add or remove licenses during the current billing period?

If a customer adds licenses during the current billing period, the licenses are available for immediate use. Checkout charges the customer a prorated amount for their next billing period. If a customer removes licenses, the reduction takes effect at the start of their next billing period. The customer can continue to use the licenses during their current billing period. Checkout charges the customer for the reduced license count starting with their next billing period.

## If an admin purchases and installs a solution with AgentExchange Checkout, can another user edit the subscription on AgentExchange?

Yes, provided the user has the “Manage Billing” permission in the Salesforce org associated with the subscription.

## Why can't my customer make an AgentExchange Checkout purchase?

If a customer clicks **Get It Now** on your listing, but can't make a Checkout purchase, verify that the customer is logged in to AgentExchange with a supported Salesforce org. Checkout supports only paid orgs whose status is Active. Trial orgs, sandbox orgs, and Developer Edition orgs aren't supported.

## Does AgentExchange Checkout support tax rates created in Stripe?

No. Although Stripe allows you to create tax rates, Checkout doesn’t support the Stripe rates. Salesforce internally manages tax rates, including rates for US sales tax and value-added tax (VAT).

## If a customer pays using AgentExchange Checkout, how can I ensure that paid features are immediately accessible?

When a customer makes a purchase using Checkout, the license records in the License Management App are updated, but feature parameters aren’t. To update feature parameters that you've created, define an Apex trigger in your License Management Org (LMO). Have the trigger fire when the license record is updated. In your trigger code, update the LMO-to-subscriber feature parameter.

**See Also**  


-   [Apex Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)
-   [Use LMO-to-Subscriber Feature Parameters to Enable and Disable Features](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/fma_lmo_to_subscriber.htm)
