---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 065eb9828f414372be2822e6ff851abc194754818f47c8e344fd35d623ac5349
title: Enhance Salesforce Spiff Mobile App Security with Multi-Factor Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spiff_mobile_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_mobile_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f07f58c37aeed984ed8a6399438f1ab0ba029d05a050e53b5dcff4ead01d358
description: Build your culture of trust, for your company and customers, by adding another layer of protection for users who log in to the Spiff mobile app. Multi-factor authentication (MFA) reduces the risk of unauthorized access to systems by requiring users to provide two or more verification factors. When multi-factor authentication (MFA) is turned on, after a user enters a password, the app asks for a code from an authenticator app before it opens Spiff. Previously, the mobile app didn't support MFA, so users couldn't complete sign-in when MFA was required.
products:
  - Cross Cloud
release: "264"
---
# Enhance Salesforce Spiff Mobile App Security with Multi-Factor Authentication

Build your culture of trust, for your company and customers, by adding another layer of protection for users who log in to the Spiff mobile app. Multi-factor authentication (MFA) reduces the risk of unauthorized access to systems by requiring users to provide two or more verification factors. When multi-factor authentication (MFA) is turned on, after a user enters a password, the app asks for a code from an authenticator app before it opens Spiff. Previously, the mobile app didn't support MFA, so users couldn't complete sign-in when MFA was required.

**Where:** This change applies to the Salesforce Spiff mobile app.

**How:** If MFA is already turned on in your company settings, users verify with an authenticator app the next time they sign in to the mobile app. To turn on MFA, from the Admin menu, go to **Settings**, select **Security**, and turn on **Enable Multi-Factor Authentication (MFA)**. The only supported secondary authentication factor is an authenticator app. MFA isn't available if your company uses single sign-on (SSO) authentication.

#### See Also

- [_Salesforce Help:_ Set Up Multi-Factor Authentication for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_mfa.htm&language=en_US)