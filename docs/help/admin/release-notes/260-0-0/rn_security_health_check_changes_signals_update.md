---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aac08a79fe935b3330fe0ab2cff6d6b323698cd894f334eb75a54466376ca67a
title: New Signals for Health Check Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_health_check_changes_signals_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_health_check_changes_signals_update.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e5f616972bf7121c49c7c4c374581d6000130767ec41328a348ca68930aeb9f
description: We’re releasing several new signals for Security Health Check, which can impact your current score. Make sure that you’ve updated your custom baselines with these new signals and addressed any non-compliant settings to maintain your org's security.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Signals for Health Check Scores

We’re releasing several new signals for Security Health Check, which can impact your current score. Make sure that you’ve updated your custom baselines with these new signals and addressed any non-compliant settings to maintain your org's security.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions. GovCloud isn’t currently supported.

**When:** We are adding new signals over the next two months. The seven new signals for this update are:

- MFA Enabled
- SAML Enabled
- Allow access to External Client App consumer secrets via Metadata API
- Terminate all of a user's sessions when an admin resets that user's password
- Lock sessions to the IP address from which they originated
- Percentage of active internal users with System Administrator profile
- Number of trusted IP ranges