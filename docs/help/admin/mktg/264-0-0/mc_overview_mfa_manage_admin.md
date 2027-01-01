---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e52cab048741fbd8b72108fc2727d0b35377806921acb07870676034c31f2992
title: Revoke an MFA Verification Method for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_manage_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_manage_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56521c7ac5f02c83764c3992b59676549b3eb8b988b3172004a8dcdf1e215d30
description: If a user loses their multi-factor authentication (MFA) verification method, a Marketing Cloud Engagement admin can disconnect it for them. Each user account must have one registered method for access. If the user hasn't registered another method, they're prompted to set up a new method the next time they log in.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Revoke an MFA Verification Method for Marketing Cloud Engagement

If a user loses their multi-factor authentication (MFA) verification method, a Marketing Cloud Engagement admin can disconnect it for them. Each user account must have one registered method for access. If the user hasn't registered another method, they're prompted to set up a new method the next time they log in.

MFA is a required part of the login experience and can’t be disabled.

These steps also apply in accounts that use single sign-on (SSO).

1. Hover over your name and click **Setup**.
2. Click **Users**, then select **User**.
3. Click the user record to manage.
4. To disconnect a user's registered method, click **Revoke** next to the method, and click **OK**.

If you disconnect a verification method, the user can register the same method again.