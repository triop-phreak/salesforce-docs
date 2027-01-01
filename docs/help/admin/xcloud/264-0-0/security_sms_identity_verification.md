---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 277a6dad7e064388c6911ab12a8ff72bebe5e8043558b2b1e17eda514198dca6
title: SMS Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_sms_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_sms_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ccb29dd53a98e8c6da2897aba1873786f89cc8664d99f52a22933ad398637d0
description: Understand how and when users can verify their identity with one-time passcodes sent via text messages (SMS).
products:
  - Security
release: "264"
---
# SMS Identity Verification

Understand how and when users can verify their identity with one-time passcodes sent via text messages (SMS).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

By default, SMS one-time passcodes are available to Salesforce users as a verification method for device activation only. SMS one-time passcodes aren’t allowed as a verification method for internal users when multi-factor authentication (MFA) is enabled. However, external users who only access your Experience Cloud sites can use SMS one-time passcodes to log in with MFA. Learn how to [Use SMS as an MFA Verification Method for External Users](https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_sms_for_external_users.htm&release=264.0.0&type=5 "If you enable multi-factor authentication (MFA) for your customer or partner Experience Cloud sites, external users can log in using one-time passcodes delivered via SMS text messages. Users need only a verified mobile number and access to their device when they log in. This option is available for external users only. External users can also verify their identity with other supported MFA verification methods such as Salesforce Authenticator built-in authenticators, security keys, and third-party authenticator apps."). For information about the contractual requirement to use MFA when accessing Salesforce products, see the [Salesforce Multi-Factor Authentication FAQ](https://help.salesforce.com/s/articleView?id=000396727&type=1&language=en_US) .

When a user requests an SMS one-time passcode, Salesforce sends a six-digit passcode to their verified mobile number. To finish verifying their identity, the user must enter the passcode in Salesforce within 15 minutes of receiving it.

If a user misses the 15-minute window to enter the passcode, they can request a different one. To limit the abuse of SMS functionality, users can’t request a passcode more than five times within the span of one hour.

- **[Countries Supported for SMS Identity Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification_sms_supported_countries.htm&release=264.0.0&type=5)**  
    These countries and regions are supported for SMS delivery in Salesforce orgs and Experience Cloud sites. For information about unsupported countries and regions, see our [compliance documentation](https://trust.salesforce.com/en/blocked/).

#### See Also

- [Countries Supported for SMS Identity Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_setup_identity_verification_sms_supported_countries.htm&release=264.0.0&type=5 "These countries and regions are supported for SMS delivery in Salesforce orgs and Experience Cloud sites. For information about unsupported countries and regions, see our compliance documentation.")
- [Device Activation](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_identity_verification.htm&release=264.0.0&type=5 "By adding extra verification to unfamiliar login attempts, device activation keeps your orgs and Experience Cloud sites secure.")