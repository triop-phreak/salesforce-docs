---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62facfb72418dcd112727b86a4e7a03c25385e5cc578721491ae349abb7917a7
title: Change the Stripe Account Associated with the Checkout Management App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-change-stripe-account.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-change-stripe-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624dae7ba1353b7a26736c4b6b2020c9358922c0374b69c0e58dc3e1feea9836
products:
  - AppExchange
---

# Change the Stripe Account Associated with the Checkout Management App

If you start managing subscriptions from another Stripe account, update your account settings in the Checkout Management App (CMA) to keep Stripe data in sync.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To configure the Checkout Management App:|CMA Admin User|

## Steps

1.  Log in to the org where the CMA is installed.

2.  Open the App Launcher, and then click **Checkout Management App**.

3.  Click **Checkout Setup**.

4.  In the Connect Stripe Account section, click **Change**.

5.  **note:** If you change or disconnect the current Stripe account, the existing Stripe data in your org remains.

    To associate a new Stripe account, click **Change Stripe Account**, and then enter a new live secret API key.


