---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad1366a0ceb81aad41136c04efa252227372aab5b4199e2c78c8b75f1867b5a8
title: Generate a Temporary MFA Verification Code for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_temporary_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_temporary_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a11265543b66b932954c43814a31b92d995f98a044c5ca0f468aa8c461b883
description: A Marketing Cloud Engagement admin can generate a temporary verification code for a user who forgot or lost their multi-factor authentication (MFA) verification method. This code is effective for 24 hours. The user can enter this code multiple times until 24 hours elapses or you revoke the code.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Generate a Temporary MFA Verification Code for Marketing Cloud Engagement

A Marketing Cloud Engagement admin can generate a temporary verification code for a user who forgot or lost their multi-factor authentication (MFA) verification method. This code is effective for 24 hours. The user can enter this code multiple times until 24 hours elapses or you revoke the code.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note MFA is a required part of the login experience and can’t be disabled. These steps also apply in accounts that use single sign-on (SSO).

1. In Marketing Cloud Engagement Setup, go to **Users** | **Users**
2. Click **Users**, then select **Users**.
3. Click the user record.
4. Click **Generate** next to **Temporary Code**.
5. Copy the temporary code shown on the screen, and communicate the value to the user via phone, email, or similar method.
6. To revoke a temporary code, click **Revoke** next to the code in the user record.