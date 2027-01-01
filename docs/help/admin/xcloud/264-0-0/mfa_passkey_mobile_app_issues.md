---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51da12a7bd4ea0dcb71842d98108e0881f29e67ec5d4d7bd236c56acbc91af90
title: Passkey Troubleshooting in the Salesforce App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_passkey_mobile_app_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_mobile_app_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c11247665181605c4a6badae774056ed902493be189b0bd1f16236e50008e81
description: Resolve issues with passkeys in the Salesforce app and apps that use Salesforce Mobile SDK.
products:
  - Security
release: "264"
---
# Passkey Troubleshooting in the Salesforce App

Resolve issues with passkeys in the Salesforce app and apps that use Salesforce Mobile SDK.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

See [PRMFA with Salesforce Mobile App Logins](https://help.salesforce.com/s/articleView?id=005390712&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note As of July 2026, the login flow shows the username field first, then prompts for a passkey or password. This change can affect your UI automations for testing mobile logins. For more information, see [Prepare for Login Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_login_changes.htm&release=262&language=en_US).

#### See Also

- [Troubleshoot Passkey Issues](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&release=264.0.0&type=5 "When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.")