---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfaa109fea80bfbe290cb3b1fb6e48513ca69585b3bf1987b680f746ad03764a
title: Migrate to a Multiple-Configuration SAML Framework (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_multi_config_saml_release_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_multi_config_saml_release_update.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e482008083084db6be2961a39378374032c5b81bf76aeb3b4c0f400d5d2d889
description: If you see this release update, your Salesforce instance is using our original single-configuration SAML framework, which supports single sign-on (SSO) with only one identity provider. We’re giving you a final reminder that with Summer ’26, we’re no longer supporting the single-configuration SAML framework. To make sure that your SSO configurations don’t break, migrate to our newer multiple-configuration SAML framework, which supports SSO with multiple identity providers instead of just one. If you don’t migrate, your SAML SSO configurations will stop working when this release update is enforced in Summer ’26.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Migrate to a Multiple-Configuration SAML Framework (Release Update)

If you see this release update, your Salesforce instance is using our original single-configuration SAML framework, which supports single sign-on (SSO) with only one identity provider. We’re giving you a final reminder that with Summer ’26, we’re no longer supporting the single-configuration SAML framework. To make sure that your SSO configurations don’t break, migrate to our newer multiple-configuration SAML framework, which supports SSO with multiple identity providers instead of just one. If you don’t migrate, your SAML SSO configurations will stop working when this release update is enforced in Summer ’26.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note This release update is available only if you’re using the single-configuration SAML framework. If you don’t see this release update, you’re already using the multiple-configuration framework, and this release update doesn’t apply to your instance.

**When:** This update is enforced for production instances in Summer ’26 and was enforced for sandboxes in Summer ’24. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

This update was first made available in Spring ’24. It was scheduled to be enforced for all instances in Summer ’24, but we enforced it only for sandboxes in Summer ’24. We postponed the enforcement date for production instances to Spring ’26 and then postponed it again to Summer ’26.

**Why:** We’re removing support for the single-configuration SAML SSO framework that you currently use. With this change, all SAML SSO configurations must use our newer multiple-configuration framework. With the multiple-configuration SAML framework, you can integrate your org or Experience Cloud site with multiple external identity providers.

**How:** If you don’t migrate to the multiple-configuration SAML framework, your SAML SSO configuration will break when this update is enforced.

When you follow the steps to migrate, your current SAML SSO configuration is preserved, but with some key changes:

- Your Salesforce login URL changes. Make sure you have a plan to communicate this change to your users.
- SAML responses from your identity provider must include the `audience` attribute. Work with your identity provider to update SAML responses as needed.
- Salesforce generates a new self-signed certificate and uses it to sign SAML requests.
- If Salesforce can’t parse a SAML response, it isn’t recorded in the login history.

Before you migrate your configuration in production, make sure you understand these changes, update your configuration accordingly, and test all changes in a sandbox.

To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Migrate to a Multiple-Configuration SAML Framework, follow the testing and activation steps.

#### See Also

- [_Salesforce Help_: SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&language=en_US)