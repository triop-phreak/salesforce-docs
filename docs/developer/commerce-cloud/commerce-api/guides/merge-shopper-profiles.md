---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 557306276c5a15579ad16fca3ed593f3e18bbcd7a7c42be6255a8d0d75aa4d53
title: Merge Shopper Profiles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/merge-shopper-profiles.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/merge-shopper-profiles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71687b1d0efc6c2cd5316f4ff91d9f5a09fd00af00d5f77d90734ab6d69f781b
products:
  - B2C Commerce
---
# Merge Shopper Profiles

B2C Commerce provides multiple ways for customers to implement shopper login functionality. Today, shoppers can log in via:

1. SFRA/Site Genesis based login for shoppers registered with B2C Commerce (first-party IDP).
2. Headless login via SLAS for shoppers registered with B2C Commerce or a third-party IDP.
3. SFRA/Site Genesis based login for shoppers registered via B2C Commerce third-party IDP, configuring external OAuth2.0 providers.

Shoppers having the same login ID across use cases 1 and 2 can now be merged to one single customer/shopper record. This enables the shoppers logging with SLAS-based login to preserve (or merge with) their existing baskets, orders, and wishlists.

**note:** Currently, we don’t support merging logins between B2C Commerce’s external OAuth2.0 providers and SLAS federating to third-party IDPs (that is, we don’t support merges between 2 and 3).

## Configure IDP within SLAS with loginMergeClaims

For details on configuring IDP with `loginMergeClaims`, see [`registerIdentityProvider`](https://developer.salesforce.com/docs/commerce/commerce-api/references/auth-admin?meta=registerIdentityProvider).

## Use Cases

The following sections describe common use cases.

### Merge an Existing B2C Commerce Profile with Federated Login via SLAS

John Doe is a registered shopper with Northern Trail Outfitters SFRA app. John’s login ID is [`john.doe@gmail.com`](mailto:john.doe@gmail.com). Northern Trail Outfitters implements a federated login to the third-party IDP (for example, Google) for their new headless app.

**Seller Action:** Configure Google IDP within SLAS with “loginMergeClaims” : “email”.

![Step 1 of shopper basket merge process diagram showing initial basket states](https://developer.salesforce.com/docs/media/commerce-api/shopper-merge-1.png)

As you can see, when John logs in with SLAS, the external profile that is created is linked to John’s existing customer profile in B2C Commerce and John is able to get the same customer ID, merging his basket from before.

### Merge an Existing B2C Commerce Profile with a Social Profile

When a B2C Commerce profile exists as well as an externally authenticated social profile (Facebook, Google):

- If both profiles exist before configuring a `loginMergeClaims` and before logging in through SLAS, no merge is performed.
- If both profiles exist and login through SLAS occurs with a third-party login with `loginMergeClaims` turned on, the account that was created last is merged.

### Merge Logins across Two Third-Party IDPs (Same Login ID)

John Doe is a registered shopper with Northern Trail Outfitters SFRA app. John’s login ID is [`john.doe@gmail.com``](mailto:john.doe@gmail.com). Northern Trail Outfitters wants to implement a federated login to 2 or more third-party IDPs (for example, Google and Facebook) for their new headless app.

**Seller Action :** Configure Google & Facebook IDPs within SLAS with “loginMergeClaims” : “email”.

![Step 2 of shopper basket merge process diagram showing merge operation](https://developer.salesforce.com/docs/media/commerce-api/shopper-merge-2.png)

As you can see, when John logs in with SLAS with Google and Facebook for the same app, the two logins map to the same customer profile in B2C Commerce and John is able to get the same customer ID, merging the baskets between the two sessions.

### Merge Logins across Two Login IDs (Same External IDP Profile)

John Doe is a registered shopper with Northern Trail Outfitters SFRA app, and logs in with either his email or his phone number. Northern Trail Outfitters wants to implement a federated login to 2 or more third-party IDPs (for example, Google or Facebook), providing shoppers flexibility in logging in with their preferred IDP for their new headless app.

**Seller Action:** Configure Google or Facebook IDP within SLAS with “loginMergeClaims” : “email, phone”.

![Step 3 of shopper basket merge process diagram showing final merged basket state](https://developer.salesforce.com/docs/media/commerce-api/shopper-merge-3.png)

As you can see, when John logs in with SLAS with Facebook first with his email and then with his phone number, the two logins map to the same customer profile in B2C Commerce, and John is able to get the same customer ID, resulting in merging the baskets between the two sessions.
