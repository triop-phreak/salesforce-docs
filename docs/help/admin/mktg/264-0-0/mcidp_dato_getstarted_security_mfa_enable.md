---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8e320df08cdfe9ea5fa519780babaefe57e6e090650f1bf33f70c1f585bd0ba
title: Enable MFA in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_security_mfa_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_security_mfa_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a23738589f532cf540f7af757d7d454f6122b49765f9c6aba27697f7a97c30c2
description: Users can enable MFA in their account.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Enable MFA in MDP

Users can enable MFA in their account.

MFA isn’t applicable for accounts that have SSO enabled. All new accounts have MFA enabled by default. Users complete MFA each time they log in to Marketing Cloud Intelligence Data Pipelines and after each session timeout. Session timeout is defined per MDP account and determines the amount of inactive time after which a user is logged out of the platform. By default, MDP times out after 60 minutes for existing accounts and 300 minutes for new accounts.

1. To the right of the navigation bar, click the dropdown arrow, and then click the **Account Settings** icon.
2. Select **Account Settings**.
3. Under **Settings**, select **Require Multi-Factor Authentication**.
4. To adjust the session timeout for all the users in the account, in **Session Timeout** change the timeout.
5. Save your work.