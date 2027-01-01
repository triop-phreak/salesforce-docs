---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1659f7b5ef7605f624e47064df1a1a6d22d2bcb89cddff9f775996ffe0996928
title: Review MFA Enrollment Status for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mfa_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5306ce41bcf1b5eec6423d8603e5a0c4811fbca47b8184f4f29f6870dadc50a
description: Review the multi-factor authentication (MFA) enrollment status of users in your account to see who hasn't registered a verification method yet.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Review MFA Enrollment Status for Marketing Cloud Engagement

Review the multi-factor authentication (MFA) enrollment status of users in your account to see who hasn't registered a verification method yet.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note For most tenants, Salesforce has integrated MFA into the login experience and it can’t be disabled. If MFA hasn’t been enforced for your tenant yet, enable it as soon as possible. See [Manage Multi-Factor Authentication (MFA)](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_transition.htm&release=264.0.0&type=5 "Prevent unauthorized access to Marketing Cloud Engagement by implementing MFA in your account. All users and admins must authenticate by using an MFA method.") for more information.

1. Log in to Engagement.
2. Hover over your name and click **Setup**.
3. Click **Users**, then select the **User** section in the sidebar.
4. Set the filter to **All Users**.
5. Review the MFA column for status information. Users who registered a verification method have a status of Enrolled. Users who haven’t registered a method have a status of Not Enrolled. These users aren't able to access their account until they do register a method.