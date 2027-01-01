---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e60876f9913445f68bcf71497407d9c6495314e73ca09163dfb29ad8a1fe316
title: Get Ready for Multi-Factor Authentication Enforcement in May
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_mfa_enforcement_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_mfa_enforcement_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a472f4655e637d18e358d7473256c641a5856243666064df72b7560e79a9638
description: The requirement to use multi-factor authentication (MFA) when accessing Salesforce products went into effect on February 1, 2022. To help customers satisfy this requirement, MFA is soon to be a permanent part of the B2C Commerce login experience. Starting May 1, 2022 and continuing on a rolling basis through the end of May, Salesforce is enabling and enforcing MFA for all users who log in directly to B2C Commerce applications.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Get Ready for Multi-Factor Authentication Enforcement in May

The requirement to use multi-factor authentication (MFA) when accessing Salesforce products went into effect on February 1, 2022. To help customers satisfy this requirement, MFA is soon to be a permanent part of the B2C Commerce login experience. Starting May 1, 2022 and continuing on a rolling basis through the end of May, Salesforce is enabling and enforcing MFA for all users who log in directly to B2C Commerce applications.

Where: This change applies to Business Manager, Account Manager, Log Center, Control Center, and On-Demand Sandboxes for Salesforce B2C Commerce.

When: May 1 through 31, 2022

How: Here's what to expect:

- On behalf of customers, Salesforce automatically enables MFA for all users who log in directly to B2C Commerce. Users already logging in with MFA aren’t affected.
- To enforce MFA, we remove the option for admins to turn off or modify MFA settings for their organizations.
- After MFA is enforced, all users must use MFA each time they log in. If a user hasn’t already registered for MFA, they’re prompted to do so before they can get access to their account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note If you use SSO to access B2C Commerce, Salesforce doesn’t enable or enforce MFA for your SSO identity provider. However, you are contractually required to implement MFA for all your users who access B2C Commerce through SSO. To satisfy this requirement, you can use your SSO provider’s MFA service.

There are some use cases that are exempt from the MFA requirement. If any of these situations apply to your implementation, take the following steps before MFA is enforced to avoid potential disruption to your business.

- If you use the ROPC grant type, you need to change to the client credential grant type or authorization grant type. See [Password Grant Type Changes for Salesforce B2C Commerce](https://help.salesforce.com/apex/HTViewSolution?urlname=Password-Grant-Type-Changes-for-Salesforce-B2C-Commerce) for more information.
- If you use automated user interface testing tools, see “How do I use MFA with system users/automated processes?” in the [B2C Commerce Multi-Factor Authentication FAQ](https://help.salesforce.com/apex/HTViewSolution?urlname=B2C-Commerce-Multi-Factor-Authentication-FAQ).
- If you’re planning to use a combination of trusted devices and trusted networks to satisfy the MFA requirement, contact your Salesforce representative.

#### See Also

- [Salesforce MFA FAQ](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ)
- [Multi-Factor Authentication Enforcement Roadmap](https://help.salesforce.com/apex/HTViewSolution?urlname=Multi-Factor-Authentication-MFA-Auto-Enablement-and-Enforcement-Roadmap)