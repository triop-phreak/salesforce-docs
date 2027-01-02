---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 959a84e505e75237548bb96bc4cf11bbbdcaf4676b713f7ee6d1afd34acc9068
title: Login and Registration Support in Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-login-support.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-login-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afc7a650daa0715632b24bc6f6c11289da14883a4f3c89bb9faaf239f9f7852a
products:
  - B2C Commerce
---
# Login and Registration Support in Storefront Next

Check out login, registration, account update and other capabilities that Storefront Next supports.

## Login

| Shopper Action                                          | Available in Storefront Next                 |
| ------------------------------------------------------- | -------------------------------------------- |
| Login using password                                    | Yes                                          |
| Login using native email OTP                            | Yes                                          |
| Login using OTP via callback URI (email/SMS/magic link) | No                                           |
| Login using passkey                                     | No\*                                         |
| Login using social sites (Google, Apple)                | Yes\*                                        |
| Login using third-party IDP (Okta, Ping, etc.)          | Not out-of-the-box, requires configuration\* |

\*Not available in Storefront Next with One-Click Checkout.

## Registration

| Shopper Action                                                 | Available in Storefront Next     |
| -------------------------------------------------------------- | -------------------------------- |
| Registration using password                                    | Yes (not enabled by default)\*\* |
| Registration using native email OTP                            | Yes                              |
| User registers a passkey (requires email OTP for verification) | No                               |

\*\*For Storefront Next with One-Click Checkout, registration using password is disabled only when the email verification site preference is disabled.

## My Account Update

Shopper must be logged in to update profile.

| Shopper Action                                                        | Available in Storefront Next |
| --------------------------------------------------------------------- | ---------------------------- |
| Verification required for email update using native email OTP         | Yes                          |
| Verification required for email update using callback URI (email OTP) | No                           |
| Verification required for phone update using callback URI (SMS OTP)   | No                           |
| Password reset/forgot password                                        | Yes                          |

## Trusted Agent and System on Behalf

| Shopper Action                                                                                                                                                                  | Available in Storefront Next |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Trusted Agent on Behalf (TAOB): Enables an agent to perform actions on behalf of a registered or guest shopper.                                                                 | No                           |
| Trusted System on Behalf (TSOB): Login flow designed for system-to-system communication in back office workflows (for example, take action as a system on behalf of a shopper). | No                           |

In this section:

- [Passwordless Login for Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-passwordless-login.md)
- [Social Login for Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-social-login.md)
- [Email Verification for Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-email-verification.md)
- [Password Reset for Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-password-reset.md)
- [Maintain Shopper Sessions Across Subdomains in Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-domain-cookie.md)

## See Also

- [Shopper Login and API Access Service (SLAS) Overview](https://developer.salesforce.com/docs/commerce/commerce-api/guides/slas.md)
