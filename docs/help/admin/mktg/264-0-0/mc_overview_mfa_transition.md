---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f75c9c06f4357978797b680f8e4c56c7ceb983a2fa8908c9127d92bd326bb33a
title: Manage Multi-Factor Authentication (MFA)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 397297aa1e8ed64cdb9274bef5421e2ea2c4cf599c6bbe4225c6ecf1b05f4bf5
description: Prevent unauthorized access to Marketing Cloud Engagement by implementing MFA in your account. All users and admins must authenticate by using an MFA method.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Manage Multi-Factor Authentication (MFA)

Prevent unauthorized access to Marketing Cloud Engagement by implementing MFA in your account. All users and admins must authenticate by using an MFA method.

To use MFA, add the IP addresses for Notification and Identity Validation Emails to your allowlist. See [IP Addresses for Inclusion on Allowlists in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_ip_addresses_for_inclusion.htm&release=264.0.0&type=5 "Add the Salesforce IP address to your allowlists so that your users can process login authentication requests. Allowing the entire set of IP addresses avoids unintended service disruptions caused by movement between primary and secondary instances.").

To require MFA for your account, log in to the top-level account using an admin account with these permissions:

- **Administration** | **General** | **Access**
- **Administration** | **Account** | **Update Account and Security Settings**

#### See Also

- [How To Configure for Success: Multi-Factor Authentication | Marketing Cloud](https://www.youtube.com/watch?v=3yWQXuc-fOg)

## Require MFA in Your Account

Before you make MFA mandatory for your account, communicate the time and date of this change to your users. Include information about the benefits of MFA, the importance of adoption, and the verification method options in your announcement. This advance notice and guidance helps your users obtain and register their MFA verification methods. We recommend that users register multiple verification options to ensure that they maintain access to their account.

1. In Setup, go to **Security** | **Multi-Factor Authentication**.
2. Click **Edit**.
3. Select **Require Multi-Factor Authentication**.
4. Save your changes.
5. Log out.

If a user doesn’t have a registered method, they’re prompted to set one up the next time they log in. They use that verification method to prove their identity for each subsequent login. See [Configure MFA Verification for Marketing Cloud Engagement Logins](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_enable_account.htm&release=264.0.0&type=5 "Configure a multi-factor authentication (MFA) method to provide an additional layer of security for your Marketing Cloud Engagement account. MFA is required for all users and can’t be turned off. The first time you log in to your account, you must register an MFA verification method. On all subsequent logins, you must log in using MFA.") for more guidance.

## Review the MFA Statuses for Your Users

You can track which of your users are enrolled in the MFA system built into Marketing Cloud Engagement. For users who log in using single sign-on (SSO), you can also review the quality of the MFA signals that your identity provider sends.

1. In Setup, go to **Users** | **Users**.
2. In the table, locate the user whose status you want to verify.

The MFA column indicates whether the user authenticates by using the MFA system built in to Marketing Cloud Engagement. For SSO users, the Authentication Context column indicates whether the SSO SAML assertion contained the required authentication signals. To view more information about authentication signals in a SAML assertion, see [Analyze a SAML Response](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_analyze_saml_response.htm&release=264.0.0&type=5 "Check the strength of the authentication signals that your SSO identity provider sends to Marketing Cloud Engagement, by using the SAML Response Analyzer.").