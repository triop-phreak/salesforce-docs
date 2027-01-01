---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db415c2c6cf3b7d2e7944468163bf0a8dc7d972012777c3a4528f1f1da0ea8ed
title: New Signals for Health Check Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_health_check_changes_new_signals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_health_check_changes_new_signals.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae0f364eb0f32cb47eef5f2a4712882cd83513c6a609149c1a9c055632ada0b9
description: Security Health Check has several new signals that can impact your current score. Update your custom baselines with these new signals and address any non-compliant settings to maintain your security.
products:
  - Cross Cloud
release: "262"
---
# New Signals for Health Check Scores

Security Health Check has several new signals that can impact your current score. Update your custom baselines with these new signals and address any non-compliant settings to maintain your security.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions. GovCloud isn’t currently supported.

**When:** We’re adding new signals over the next two months. The seven new signals for this update are:

- MFA Enabled
- SAML Enabled
- Allow access to External Client App consumer secrets via Metadata API
- Terminate all of a user's sessions when an admin resets that user's password
- Lock sessions to the IP address from which they originated
- Percentage of active internal users with System Administrator profile
- Number of trusted IP ranges