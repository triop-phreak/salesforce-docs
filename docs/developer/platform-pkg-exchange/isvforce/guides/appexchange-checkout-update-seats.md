---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b53eeaae5686116cf3814d5419dfd994782dab60e7351528e20a53f669badc59
title: Add or Remove Licenses from an AgentExchange Checkout Subscription
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-update-seats.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-update-seats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff842a6670d19f5931611caea3423546e56792b84bf8f98a80b8400602c296a2
products:
  - AppExchange
---

# Add or Remove Licenses from an AgentExchange Checkout Subscription

Your customers can add or remove licenses from their Checkout subscriptions on AgentExchange. If a customer adds licenses during the current billing period, the additional licenses are available immediately. Checkout charges the customer a prorated amount for their next billing period. If a customer removes licenses, the removal takes effect at the start of their next billing period. Checkout charges the customer for the reduced license count when the removal takes effect. Share these self-service steps for updating their subscription on AgentExchange.

**Audience:** ISV Partners Using Checkout

## Before You Begin

| User Permissions Needed                |                |
| -------------------------------------- | -------------- |
| To manage AgentExchange subscriptions: | Manage Billing |

**warning:** Don’t use the Stripe website to change the number of seats included in your AgentExchange customers’ licenses. The changes won’t sync to Checkout or the License Management App (LMA).

If the licenses are provisioned through Checkout, have the customer modify them using the instructions in this topic. If the licenses aren’t provisioned through Checkout, make license updates with the LMA using the instructions in [Modify a License Record](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/lma_edit_license.htm).

## Steps

1.  Log in to [AgentExchange](https://appexchange.salesforce.com/).

2.  From the user profile menu, click **My Installs & Subscriptions**.

3.  Find the subscription that you want to update.

4.  From the dropdown list, select **Manage Subscription**.

5.  Click **Edit**.

6.  Go to Payment Details, and then edit the number of licenses associated with the subscription.

7.  Click **Review Changes**.

8.  Agree to the terms and conditions, and then click **Save**.
