---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6828bf8abf87dcd442483905918a3950ce667d9435dad0fc308f4857700ae958
title: Login and Registration Support for Hybrid Storefront Next Storefronts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-login-support-hybrid.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-login-support-hybrid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d755750e235d39f3851d2c6e3ce2683ecbd5bf7bd18a87e88df7549c676be63b
products:
  - B2C Commerce
---
# Login and Registration Support for Hybrid Storefront Next Storefronts

Check out login, registration, account update and other capabilities that Storefront Next supports when combined with other storefront types in a hybrid app.

## Features Available for Storefront Next and SFRA

These tables show the supported features when the hybrid storefront implements login from Storefront Next and SFRA.

### Login

| Shopper Action                                          | Available for Login in Storefront Next and SFRA | Available When Only Storefront Next Implements Login | Available When Only SFRA Implements Login |
| ------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| Login using password                                    | Yes if password-based login is enabled          | Yes                                                  | Yes if password-based login is enabled    |
| Login using native email OTP                            | Yes for Storefront Next. No for SFRA.           | Yes                                                  | No                                        |
| Login using OTP via callback URI (email/SMS/magic link) | No                                              | No                                                   | No                                        |
| Login using passkey                                     | No                                              | No                                                   | No                                        |
| Login using social sites (Google, Apple)                | Yes                                             | Yes                                                  | Yes                                       |

### Registration

| Shopper Action                                                 | Available for Login in Storefront Next and SFRA | Available When Only Storefront Next Implements Login | Available When Only SFRA Implements Login |
| -------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| Registration using password                                    | Yes if password-based login is enabled          | Yes                                                  | Yes if enabled                            |
| Registration using native email OTP                            | Yes for Storefront Next. No for SFRA.           | Yes                                                  | No                                        |
| Registration using callback URI                                | Yes for Storefront Next. No for SFRA.           | Yes                                                  | No                                        |
| User registers a passkey (requires email OTP for verification) | No                                              | No                                                   | No                                        |

### My Account Update

Shopper must be logged in to update profile.

| Shopper Action                                                        | Available for Login in Storefront Next and SFRA | Available When Only Storefront Next Implements Login | Available When Only SFRA Implements Login |
| --------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| Verification required for email update using native email OTP         | Yes for Storefront Next. No for SFRA.           | Yes                                                  | No                                        |
| Verification required for email update using callback URI (email OTP) | Yes for Storefront Next. No for SFRA.           | Yes                                                  | No                                        |
| Verification required for phone update using callback URI (SMS OTP)   | No                                              | No                                                   | No                                        |
| Password reset/forgot password                                        | Yes                                             | Yes                                                  | Yes                                       |

### Trusted Agent and System on Behalf

| Shopper Action                                                                                                                                                                  | Available for Login in Storefront Next and SFRA | Available When Only Storefront Next Implements Login | Available When Only SFRA Implements Login |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------------------------- | ----------------------------------------- |
| Trusted Agent on Behalf (TAOB): Enables an agent to perform actions on behalf of a registered or guest shopper.                                                                 | No                                              | No                                                   | No                                        |
| Trusted System on Behalf (TSOB): Login flow designed for system-to-system communication in back office workflows (for example, take action as a system on behalf of a shopper). | No                                              | No                                                   | No                                        |

## Features Available for Storefront Next and SiteGenesis

These tables show the supported features when the hybrid storefront implements login from Storefront Next and SiteGenesis.

### Login

| Shopper Action                                          | Available for Login in Storefront Next and SiteGenesis | Available When Only Storefront Next Implements Login | Available When Only SiteGenesis Implements Login |
| ------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------ |
| Login using password                                    | Yes if password based login is enabled                 | Yes                                                  | Yes if password-based login is enabled           |
| Login using native email OTP                            | Yes for Storefront Next. No for SiteGenesis.           | Yes                                                  | No                                               |
| Login using OTP via callback URI (email/SMS/magic link) | No                                                     | No                                                   | No                                               |
| Login using passkey                                     | No                                                     | No                                                   | No                                               |
| Login using social sites (Google, Apple)                | Yes                                                    | Yes                                                  | No                                               |

### Registration

| Shopper Action                                                 | Available for Login in Storefront Next and SiteGenesis | Available When Only Storefront Next Implements Login | Available When Only SiteGenesis Implements Login |
| -------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------ |
| Registration using password                                    | Yes if password based login is enabled                 | Yes                                                  | Yes                                              |
| Registration using native email OTP                            | Yes for Storefront Next. No for SiteGenesis.           | Yes                                                  | No                                               |
| Registration using callback URI                                | Yes for Storefront Next. No for SiteGenesis.           | No                                                   | No                                               |
| User registers a passkey (requires email OTP for verification) | No                                                     | No                                                   | No                                               |

### My Account Update

Shopper must be logged in to update profile.

| Shopper Action                                                        | Available for Login in Storefront Next and SiteGenesis | Available When Only Storefront Next Implements Login | Available When Only SiteGenesis Implements Login |
| --------------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------ |
| Verification required for email update using native email OTP         | Yes for Storefront Next. No for SiteGenesis.           | Yes                                                  | No                                               |
| Verification required for email update using callback URI (email OTP) | Yes for Storefront Next. No for SiteGenesis.           | Yes                                                  | No                                               |
| Verification required for phone update using callback URI (SMS OTP)   | No                                                     | No                                                   | No                                               |
| Password reset/forgot password                                        | Yes                                                    | Yes                                                  | Yes                                              |

### Trusted Agent and System on Behalf

| Shopper Action                                                                                                                                                                  | Available for Login in Storefront Next and SiteGenesis | Available When Only Storefront Next Implements Login | Available When Only SiteGenesis Implements Login |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------ |
| Trusted Agent on Behalf (TAOB): Enables an agent to perform actions on behalf of a registered or guest shopper.                                                                 | No                                                     | No                                                   | No                                               |
| Trusted System on Behalf (TSOB): Login flow designed for system-to-system communication in back office workflows (for example, take action as a system on behalf of a shopper). | No                                                     | No                                                   | No                                               |

## See Also

- [Shopper Login and API Access Service (SLAS) Overview](https://developer.salesforce.com/docs/commerce/commerce-api/guides/slas.md)
