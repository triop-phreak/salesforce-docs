---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d33455eca677b326a2ac003e4fb158e8abb3f3ee334e3c1a2a96244a4b70412
title: Multi-Factor Authentication Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_31_75_w9901601_mfa_options_lb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_31_75_w9901601_mfa_options_lb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc181799fb78def6a823d39256a7bf8f6e277215937640af22d8a7ac5ebdaee
description: The option to exclusively use the Salesforce Authenticator is being replaced with the option to select from a number of different multi-factor authentication (MFA) options. The Salesforce Authenticator is still the default form of authentication.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Multi-Factor Authentication Options

The option to exclusively use the Salesforce Authenticator is being replaced with the option to select from a number of different multi-factor authentication (MFA) options. The Salesforce Authenticator is still the default form of authentication.

**When:** This feature will roll out between October 18 and October 20.

**How:** Most users don't need to change their settings for this release. However, if your organization uses Resource Owner Password Grant, follow [these steps](https://help.salesforce.com/s/articleView?id=000363188&type=1&language=en_US) to avoid MFA failures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Due to the expiration of a CA root certificate on September 30, 2021, some users may experience MFA failure starting on October 18, 2021. The failure is linked to browsers or operating systems that are not set to allow the automatic update of the trusted root certificate. Users can refer to this [knowledge article](https://help.salesforce.com/s/articleView?id=000363319&type=1&language=en_US) for clarification and steps to avoid authentication failure.