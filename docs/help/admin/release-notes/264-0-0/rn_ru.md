---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f912242a2482efdfb4d4398a8b0ccccba51326fce3da22cdb6f6a7cd7e2f84
title: Release Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da428b6071859b98e9df099959ed08094684af96ba0e824a60771b6294cf8e60
description: Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.
products:
  - Cross Cloud
release: "264"
---
# Release Updates

Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.

Every time a release update is created, it gets scheduled to be enforced in a future release. We announce each update and its schedule here as soon as that schedule is known, but occasionally, updates are postponed or canceled. If that happens, we let you know in the section that describes that specific release update.

Often, release updates provide a Test Run option so you can enable an update and examine any changes to your org, including changes to customizations, before that update’s Complete Steps By date. You can view attachments in the Salesforce mobile app, but you can’t edit them.

To view release updates, from Setup, in the Quick Find box, enter Release Updates, and select **Release Updates**.

## Enforced with This Release

These updates are scheduled to be enforced this release.

[Assign Use Any API Auth Permission for SOAP login() (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap_login.htm&release=264.0.0&type=5 "To authenticate with the SOAP API login() operation, all users must have the Use Any API Auth user permission assigned to them. Users without the Use Any API Auth user permission can no longer authenticate with SOAP API login() and will encounter an error. Beginning December 1, 2026, this requirement is enforced uniformly across all orgs and environments (production, pre-production sandboxes, etc.). You can run tests in advance using the Release Update in Setup.")

To authenticate with the SOAP API login() operation, all users must have the Use Any API Auth user permission assigned to them. Users without the Use Any API Auth user permission can no longer authenticate with SOAP API login() and will encounter an error.

[Enable Accessibility Enhancements for Cards, Docked Containers, Menu Lists, and Panels (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_cards_docked_containers_ru_262.htm&release=264.0.0&type=5 "To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of cards, docked containers, menu lists, and panels when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.")

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of cards, docked containers, menu lists, and panels when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. This update was first available in Summer ’26 and is enforced in Winter ’27.

[Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_datepicker_recordheaders_ru.htm&release=264.0.0&type=5 "To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first. This update was first available in Winter ’26 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.")

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. This update was first available in Winter ’26 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.

[Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_page_headers_modals_ru.htm&release=264.0.0&type=5 "To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.")

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.

[Enable Profile Filtering (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_permissions_profile_filtering_enforced.htm&release=264.0.0&type=5 "To improve the security of your Salesforce org, the Profile Filtering setting is enabled by default. Profile filtering prevents users from viewing profile names other than their own unless they’re assigned the View All Profiles permission. If a user’s role requires them to see all profile names, assign them the View All Profiles permission before this release update is enforced. This update was first available in Summer ’26 and is enforced in Winter ’27.")

To improve the security of your Salesforce org, the Profile Filtering setting is enabled by default. Profile filtering prevents users from viewing profile names other than their own unless they’re assigned the View All Profiles permission. If a user’s role requires them to see all profile names, assign them the View All Profiles permission before this release update is enforced. This update was first available in Summer ’26 and is enforced in Winter ’27.

## Scheduled To Be Enforced Before Spring ’27

These updates are scheduled to be enforced before Spring ’27. The list can include new, previously announced, and previously postponed release updates.

[Block Direct Login for Single Sign-On Users Without Salesforce-Registered MFA (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_block_direct_login.htm&release=264.0.0&type=5 "Salesforce blocks direct login (username and password) for users who log in via single sign-on (SSO) and who haven’t registered a multi-factor authentication (MFA) method in Salesforce. This change affects orgs that use SSO and direct login. This update is available starting in December 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production starting on February 4, 2027.")

Salesforce blocks direct login (username and password) for users who log in via single sign-on (SSO) and who haven’t registered a multi-factor authentication (MFA) method in Salesforce. This change affects orgs that use SSO and direct login. This update is available starting in December 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production starting on February 4, 2027.

[Finish Preparing for MFA Enforcement for All Employee Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_mfa_enforcement.htm&release=264.0.0&type=5 "To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and Single Sign-On (SSO). This release update applies only to orgs that received an extension for MFA enforcement. Make sure that your users know what to expect when your org reaches the extension deadline and MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")

To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and Single Sign-On (SSO). This release update applies only to orgs that received an extension for MFA enforcement. Make sure that your users know what to expect when your org reaches the extension deadline and MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

[Finish Preparing for MFA Enforcement for Previously Exempt Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_mfa_exempt_users.htm&release=264.0.0&type=5 "To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and single sign-on (SSO). This release update applies only to orgs that received an extension to use the “Waive Multi-Factor Authentication for Exempt Users” permission. Make sure that these users know what to expect when their exemption ends. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")

To help protect your org from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins, including direct UI and single sign-on (SSO). This release update applies only to orgs that received an extension to use the “Waive Multi-Factor Authentication for Exempt Users” permission. Make sure that these users know what to expect when their exemption ends. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

[Finish Preparing for Phishing-Resistant MFA Enforcement for Privileged Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_phishing_resistant_mfa.htm&release=264.0.0&type=5 "To help protect your org's most privileged accounts from phishing and account takeover risks, Salesforce requires phishing-resistant multi-factor authentication (MFA) for users with the System Administrator profile or privileged permissions. This release update applies only to orgs that received an extension for phishing-resistant MFA enforcement. Make sure that your privileged users know what to expect when your org reaches the extension deadline and phishing-resistant MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")

To help protect your org's most privileged accounts from phishing and account takeover risks, Salesforce requires phishing-resistant multi-factor authentication (MFA) for users with the System Administrator profile or privileged permissions. This release update applies only to orgs that received an extension for phishing-resistant MFA enforcement. Make sure that your privileged users know what to expect when your org reaches the extension deadline and phishing-resistant MFA is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

[Finish Preparing for Step-Up Authentication Enforcement on Report Exports (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_extension_step_up_exports.htm&release=264.0.0&type=5 "To help protect your org's data from unauthorized exfiltration, Salesforce requires users to complete a step-up authentication challenge when they export reports. This release update applies only to orgs that received an extension for step-up authentication enforcement. Make sure that your users have a verification method and that they know what to expect when step-up authentication is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.")

To help protect your org's data from unauthorized exfiltration, Salesforce requires users to complete a step-up authentication challenge when they export reports. This release update applies only to orgs that received an extension for step-up authentication enforcement. Make sure that your users have a verification method and that they know what to expect when step-up authentication is enforced. If you need more time, you can request another extension with the self-service tool in this release update. This update is available starting in November 2026.

[Maintain Your Email Verification Exception (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_maintain_verfication_exception.htm&release=264.0.0&type=5 "If you previously disabled user email verifications through Salesforce Customer Support, configure an authorized email domain setting to maintain your exception and to preserve your users' ability to send email. When this release update is enforced, Salesforce removes the existing domain allowlists that disable email verification. This update is available starting in Winter '27 and is enforced on December 1, 2026.")

If you previously disabled user email verifications through Salesforce Customer Support, configure an authorized email domain setting to maintain your exception and to preserve your users’ ability to send email. When this release update is enforced, Salesforce removes the existing domain allowlists that disable email verification. This update is available starting in Winter ’27 and is enforced on December 1, 2026.

[Migrate to an Easier Way to Require Single Sign-On (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_require_sso.htm&release=264.0.0&type=5 "Salesforce is making it easier for you to require single sign-on (SSO) for your users. If you currently require SSO by using a legacy configuration, this release update automatically migrates your org to a simpler configuration. This update is available starting in November 2026. Salesforce enforces this update in sandboxes starting on January 7, 2027 and in production orgs starting on February 4, 2027.")

Salesforce is making it easier for you to require single sign-on (SSO) for your users. If you currently require SSO, this release update automatically migrates your org to a new, simpler configuration. This update is available starting in November 2026. It's enforced in sandboxes starting on January 7, 2027 and in production orgs starting on February 4, 2027.

[Restrict the OAuth 2.0 Device Flow to Local External Client Apps (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_device.htm&release=264.0.0&type=5 "To protect your org from misuse of the OAuth device flow, Salesforce now restricts this flow to local external client apps with a supported callback URL value that meets new security requirements. To prepare for this change, review your usage of the device flow and update your connected apps and external client apps. For connected apps, you must migrate to external client apps to continue using the device flow. This update is available in late Summer ’26 and is enforced on November 30, 2026.")

To protect your org from misuse of the OAuth device flow, Salesforce now restricts this flow to local external client apps with a supported callback URL value that meets new security requirements. To prepare for this change, review your usage of the device flow and update your connected apps and external client apps. For connected apps, you must migrate to external client apps to continue using the device flow. This update is available in late Summer ’26 and is enforced on November 30, 2026.

## Scheduled to Be Enforced in Spring ’27

These updates are scheduled to be enforced in Spring ’27. The list can include new, previously announced, and previously postponed release updates.

[Conceal Personal Information Fields from Guest Users (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_conceal_pii_guests.htm&release=264.0.0&type=5 "Set field visibility for guest users without affecting your settings for other external users. Turn on Independent Guest Field Masking to hide certain fields specifically from guest users. This update adds a new Guest_PersonalInfo_EPIM field set so that you can secure guest-facing fields without changing what portal users see.")

Set field visibility for guest users without affecting your settings for other external users. Turn on Independent Guest Field Masking to hide certain fields specifically from guest users. This update adds a new Guest\_PersonalInfo\_EPIM field set so that you can secure guest-facing fields without changing what portal users see. This update was first available in Winter ’27 and is enforced in Spring ’27.

[Enable Accessibility Enhancements for To Do Lists and Lightning Dual Listboxes When Zoom Is Greater Than 200% (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_todo_listboxes_ru_262.htm&release=264.0.0&type=5 "To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of To Do lists and Lightning dual listboxes when viewed at high magnification. This is part of our effort to comply with WCAG 2.2 Resize and Reflow guidelines.")

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of To Do lists and Lightning dual listboxes when viewed at high magnification. This is part of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. This update was first available in Summer ’26 and is enforced in Spring ’27.

[OAuth User-Agent and Hybrid User-Agent Flows Retirement (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_useragent.htm&release=264.0.0&type=5 "Salesforce is retiring the OAuth user-agent flow and the OAuth hybrid user-agent flow. For better security, update your integrations to use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension. This update was first available in late Summer ’26 and is enforced on February 20, 2027.")

Salesforce is retiring the OAuth user-agent flow and the OAuth hybrid user-agent flow. For better security, update your integrations to use the OAuth web-server flow or hybrid web-server flow with the Proof Key for Code Exchange (PKCE) extension. This update was first available in late Summer ’26 and is enforced on February 20, 2027.

[Remove Non-Public Fields from Record Data in Aura Action Responses (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_rus_remove_nonpublic_fields_ru.htm&release=264.0.0&type=5 "To improve security, Salesforce is removing non-public system fields from record data returned in Aura action responses. This update filters out internal system fields that aren’t part of the public Salesforce API. Review your Lightning components that process standard and custom object data to avoid JavaScript errors or missing data. Use only API-supported fields in your components to make sure that your data appears correctly. This update was first available in Summer ’26 and is enforced in Spring ’27.")

To improve security, Salesforce is removing non-public system fields from record data returned in Aura action responses. This update filters out internal system fields that aren’t part of the public Salesforce API. Review your Lightning components that process record data to avoid JavaScript errors or missing data. Use only API-supported fields in your components to ensure that your data displays correctly. This update was first available in Summer ’26 and is enforced in Spring ’27.

[Render Visualforce Pages as Accessible (Tagged) PDFs (Beta) (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_vf_accessible_pdf_ru.htm&release=264.0.0&type=5 "With this update enabled, Visualforce pages rendered with renderAs=\"pdf\" use the accessible PDF rendering engine, which produces tagged PDF/UA output. Tagged PDFs include the document structure and metadata that assistive technologies such as screen readers rely on. This update is available starting in Winter ’27.")

With this update enabled, Visualforce pages rendered with `renderAs="pdf"` use the accessible PDF rendering engine, which produces tagged PDF/UA output. Tagged PDFs include the document structure and metadata that assistive technologies such as screen readers rely on. This update is available starting in Winter ’27 and is enforced in Summer ’27.

[Retirement of OAuth 2.0 Username-Password Flow for Connected Apps (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_oauth_unpw.htm&release=264.0.0&type=5 "When this release update is enforced, we'll stop supporting the OAuth 2.0 username-password flow for connected apps. This update will break all connected app integrations that use this flow. For better security, update your integrations to use the OAuth 2.0 web-server flow or the OAuth 2.0 client credentials flow instead. This update was first available in Spring ’26 and was scheduled to be enforced in Winter ’27, but we postponed the enforcement date to February 20, 2027.")

When this release update is enforced, we'll stop supporting the OAuth 2.0 username-password flow for connected apps. This update will break all connected app integrations that use this flow. For better security, update your integrations to use the OAuth 2.0 web-server flow or the OAuth 2.0 client credentials flow instead. This update was first available in Spring ’26 and was scheduled to be enforced in Winter ’27, but we postponed the enforcement date to February 20, 2027.

[Roll Back Platform Event Trigger Transactions on Unhandled Exceptions](https://help.salesforce.com/s/articleView?id=release-notes.rn_roll_back_platform_event_trigger_transactions_on_unhandled_exceptions.htm&release=264.0.0&type=5 "This update rolls back the transaction of a platform event Apex trigger when it throws an unhandled exception, so that partially written records are no longer committed.")

When this release update is enforced, transactions of a platform event Apex trigger are rolled back when the trigger throws an unhandled exception so that partially written records are no longer committed.

[Salesforce Connect Cross-Org Adapter Legacy Authentication Is Being Retired (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_connect_xorg_legacy_auth_retiring_ru.htm&release=264.0.0&type=5 "The password and OAuth 2.0 authentication methods for the Salesforce Connect cross-org adapter are being retired. These authentication methods rely on the SOAP login() call, which is being retired. The cross-org adapter now supports named credentials for authentication. Migrate any cross-org adapter external data sources to use named credentials, a more robust and secure authentication method.")

The password and OAuth 2.0 authentication methods for the Salesforce Connect cross-org adapter are being retired in Spring ’27. Migrate any cross-org adapter external data sources to use named credentials, a more robust and secure authentication method.

[Salesforce to Salesforce Is Being Retired (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_salesforce_to_salesforce_retiring_ru.htm&release=264.0.0&type=5 "Salesforce to Salesforce is being retired in Spring ’27. Salesforce has more powerful and integrated solutions that align with modern business needs. To prevent disruption when Salesforce ends support for the Salesforce to Salesforce product, make sure that you migrate your integrations to one of these recommended solutions: Partner Cloud, Data Cloud One, MuleSoft Anypoint, or MuleSoft for Flow.")

Salesforce to Salesforce is being retired in Spring ’27. Salesforce has more powerful and integrated solutions that align with modern business needs. To prevent disruption when Salesforce ends support for the Salesforce to Salesforce product, make sure that you migrate your integrations to one of these recommended solutions: Partner Cloud, Data Cloud One, MuleSoft Anypoint, or MuleSoft for Flow.

[SOAP API login() Call in SOAP API Versions 31.0 Through 64.0 Is Being Retired (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap_login_retirement.htm&release=264.0.0&type=5 "In Summer ‘27, the SOAP API login() call in SOAP API versions 31.0 through 64.0 will no longer be supported and no longer be available.")

In Summer ‘27, the SOAP API `login()` call in SOAP API versions 31.0 through 64.0 will no longer be supported and no longer be available.

[Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sharing_apex_recalc.htm&release=264.0.0&type=5 "To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, triggers, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update was first available in Spring ’26.")

To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, triggers, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update was first available in Spring ’26.

[Update Instanced URLs in API Traffic (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_update_instanced_urls_in_api_traffic.htm&release=264.0.0&type=5 "To prevent disruption when Salesforce ends support for API traffic that uses an incorrect instanced URL, make sure that API traffic to your org uses the org’s My Domain login URL. First available in Summer ’25, this release update was scheduled to be enforced in Spring ’26, but we postponed enforcement to a phased schedule that starts in October 2026 in sandboxes and January 2027 in production.")

To prevent disruption when Salesforce ends support for API traffic that uses an incorrect instanced URL, make sure that API traffic to your org uses the org’s My Domain login URL. First available in Summer ’25, this release update was scheduled to be enforced in Spring ’26, but we postponed enforcement to a phased schedule that starts in October 2026 in sandboxes and January 2027 in production.

[View Setup Audit Trail Permission to Access Setup Audit Trail (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_audit_trail.htm&release=264.0.0&type=5 "Control access to Setup Audit Trail with the dedicated View Setup Audit Trail permission. Admins can provide access without granting the broader View Setup permission, supporting the principle of least privilege. Existing access is preserved automatically. For new users who require Setup Audit Trail access, assign the permission through a profile or permission set.")

Control access to Setup Audit Trail with the dedicated View Setup Audit Trail permission. Admins can provide access without granting the broader View Setup permission, supporting the principle of least privilege. Existing access is preserved automatically. For new users who require Setup Audit Trail access, assign the permission through a profile or permission set. This update is enforced in Spring ’27.

## Scheduled To Be Enforced Before Summer ’27

These updates are scheduled to be enforced before Summer ’27. The list can include new, previously announced, and previously postponed release updates.

## Scheduled to Be Enforced in Summer ’27

These updates are scheduled to be enforced in Summer ’27. The list can include new, previously announced, and previously postponed release updates.

[Block Apex Anonymous Code Execution from Managed Packages (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_block_exec_anon_ru.htm&release=264.0.0&type=5 "To strengthen subscriber org security, block managed package session IDs from authenticating anonymous Apex code. If you enable this update, installed managed packages can no longer use UserInfo.getSessionId() to obtain a session ID and then use the session ID to execute anonymous Apex.")

To strengthen subscriber org security, block managed package session IDs from authenticating anonymous Apex code. If you enable this update, installed managed packages can no longer use `UserInfo.getSessionId()` to obtain a session ID and then use the session ID to execute anonymous Apex. This update was first available in Summer ’26.

[Migrate All Connected Apps to External Client Apps (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_migrate_all_connected_apps.htm&release=264.0.0&type=5 "Keep your integrations supported by migrating to external client apps. In Summer '27, Salesforce is ending support for connected apps. Connected apps will keep working, but Salesforce will no longer fix bugs or provide support for the integrations and authorization flows that use them. This update is available starting in Winter ’27 and is enforced for production instances in Summer ’27.")

Keep your integrations supported by migrating to external client apps. In Summer '27, Salesforce is ending support for connected apps. Connected apps will keep working, but bug fixes, integrations, and authorization flows will no longer be supported. This update is available starting in Winter ’27 and is enforced for production instances in Summer ’27.

[Optimize Performance for Revenue Management (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_optimize_performance.htm&release=264.0.0&type=5 "This update optimizes the Configuration API to speed up processing times in Product Configurator. Enable the test run in a sandbox environment to confirm that the optimizations work with your setup. This update is available starting in Winter ’27.")

With this update, the Configuration API is optimized to reduce configuration processing times when using Product Configurator. Enable the test run in a sandbox environment to confirm that the optimizations work with your setup. This update is available starting in Winter ’27.

## Canceled Updates

These updates were announced in a previous release but are now canceled. They were removed from the Release Updates node and aren’t enforced. The list can include previously announced and previously postponed release updates.

[Adopt Authorized Email Domains (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_adopt_authorized_email_domains.htm&release=264.0.0&type=5 "This update has been canceled and replaced by the Maintain Your Email Verification Exception update.")

This update has been canceled and replaced by the Maintain Your Email Verification Exception update.