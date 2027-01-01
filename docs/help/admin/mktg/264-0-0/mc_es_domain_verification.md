---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b00c28658002011bf3ed29cfd00aaf9877fbdb20ac70ea0719c9d8192c5fc9
title: Domain Verification for Marketing Cloud Engagement Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_domain_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31ba91c176987d2a6973d8412dacdeb69b3e15c1356a9f981293c5cc631126cd
description: To send an email from Marketing Cloud Engagement, you must use a Verified Domain as the Sending Domain in a From Address. Verification ensures that only authorized domains can be used within your account to send emails using your company’s domain, preventing domain spoofing and unauthorized use.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Domain Verification for Marketing Cloud Engagement Email

To send an email from Marketing Cloud Engagement, you must use a Verified Domain as the Sending Domain in a From Address. Verification ensures that only authorized domains can be used within your account to send emails using your company’s domain, preventing domain spoofing and unauthorized use.

## Creating a Verified Domain

To streamline the verification process and avoid sending restrictions, your account must validate ownership of a domain before creating From Addresses. You create Verified Domains in three ways:

- Purchase a Sender Authentication Package. See [Working with the Email Sender Authentication Package](https://help.salesforce.com/s/articleView?id=mktg.mc_es_sender_authentication_package.htm&release=264.0.0&type=5 "To brand your links and image URLs with your authenticated sending domain, use the Sender Authentication Package (SAP) for Marketing Cloud Engagement. The consistent branding that SAP offers can help any marketer improve sender reputation and subscriber trust, while ensuring domain-level compliance with bulk-sender guidelines. Customers who send more than 250,000 email messages per month must use SAP.").
- Purchase a Private Domain. See [Working with the Email Sender Authentication Package](https://help.salesforce.com/s/articleView?id=mktg.mc_es_sender_authentication_package.htm&release=264.0.0&type=5 "To brand your links and image URLs with your authenticated sending domain, use the Sender Authentication Package (SAP) for Marketing Cloud Engagement. The consistent branding that SAP offers can help any marketer improve sender reputation and subscriber trust, while ensuring domain-level compliance with bulk-sender guidelines. Customers who send more than 250,000 email messages per month must use SAP.")
- [Create a Registered Domain](https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_registration.htm&release=264.0.0&type=5 "Domain Registration verifies From addresses of accounts that aren't part of a recommended authenticated domain. To streamline the verification process and avoid sending restrictions, register a non-authenticated domain and validate the entire domain’s ownership. All associated user email addresses that use the registered domain are verified without sending an email to that address. Authenticating a domain in Marketing Cloud Engagement requires a Sender Authentication Package or Private Domain.")

Once a domain is verified, all associated user email addresses that use the domain are automatically verified without requiring additional mail inbox verification.

## Understanding Email Domains

To determine the domain for your From addresses, get familiar with the parts of an email address. An email address has three parts:

- The local-part, which is often the username of the recipient and is a specific mailbox.
- The @ symbol.
- The domain that is applied to organizations and companies, for example ntoretail.com.

A domain can have an unlimited number of email addresses associated with it.

## Viewing Verified Domains and Addresses

You can view all of your account's established domains and individual From Addresses in Setup under From Address Management.

Review the list of domains and addresses associated with your account:

- Verified Domains: Rows representing entire domains are designated with a type: SAP, Private, or Registered.
- From Addresses: Rows representing individual sender emails that use your Verified Domains. You can create an unlimited number of From Addresses using any of your Verified Domains.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Existing accounts may see From Addresses marked with User Domain type.

- **[From Address and Domain Verification Checklist](https://help.salesforce.com/s/articleView?id=mktg.mc_es_from_address_and_domain_verification_configuration_checklist.htm&release=264.0.0&type=5)**  
    To avoid restricted sends, verify any From email address you plan to use with Marketing Cloud Engagement. Use this checklist to help you locate and verify sending From addresses. You may not use From addresses found in all these areas. All verified From addresses can be found in From Address Management.
- **[Domain Verification FAQ](https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_verification_faq.htm&release=264.0.0&type=5)**  
    Review frequently asked questions about Domain Verification in Marketing Cloud Engagement.
- **[From Address Management](https://help.salesforce.com/s/articleView?id=mktg.mc_es_from_address_management.htm&release=264.0.0&type=5)**  
    Add a single From address and import multiple From addresses within Setup From Address Management. Importing multiple addresses is ideal for accounts that use AMPscript in Sender Profiles to create dynamic From addresses in email sends. Only import addresses that you plan to use as From addresses in email sends.
- **[Domain Registration](https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_registration.htm&release=264.0.0&type=5)**  
    Domain Registration verifies From addresses of accounts that aren't part of a recommended authenticated domain. To streamline the verification process and avoid sending restrictions, register a non-authenticated domain and validate the entire domain’s ownership. All associated user email addresses that use the registered domain are verified without sending an email to that address. Authenticating a domain in Marketing Cloud Engagement requires a Sender Authentication Package or Private Domain.

#### See Also

- [Marketing Cloud Account Settings](https://help.salesforce.com/articleView?id=mktg.mc_es_view_account_settings.htm&language=en_US)
- [Sender Profile](https://help.salesforce.com/articleView?id=mktg.mc_es_sender_profile.htm&language=en_US)
- [Marketing Cloud Users](https://help.salesforce.com/articleView?id=mktg.mc_overview_users.htm&language=en_US)
- [From Address and Domain Verification Checklist](https://help.salesforce.com/articleView?id=mktg.mc_es_from_address_and_domain_verification_configuration_checklist.htm&language=en_US)
- [From Address Management](https://help.salesforce.com/articleView?id=mktg.mc_es_from_address_management.htm&language=en_US)
- [Domain Registration](https://help.salesforce.com/articleView?id=mktg.mc_es_domain_registration.htm&language=en_US)