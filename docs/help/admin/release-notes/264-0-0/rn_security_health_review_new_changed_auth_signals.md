---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c098bd2f5b917d6107f6efecc7dd3fde9412ac1e46f9f15e593777a80174c3ff
title: Identify Authentication Risks Using New and Recategorized Signals in Security Health Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_health_review_new_changed_auth_signals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_health_review_new_changed_auth_signals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 155e9eba1b1f9799076abf321f2dc88fca278f69dd8f8b7693ee559c5ec1131e
description: Security Health Check adds four new Security Setting signals that flag potential risks in your org's authentication setup, including a signal for the high-risk setting Require MFA for all direct UI logins. Based on customer feedback, the Number of trusted IP ranges signal is recategorized, moving from High-Risk Security Settings to Informational Security Settings to align it better with the current threat model. Your org’s Health Check score may change as these signals are evaluated by Security Health Check based on the Security Health Check baseline you use.
products:
  - Cross Cloud
release: "264"
---
# Identify Authentication Risks Using New and Recategorized Signals in Security Health Check

Security Health Check adds four new Security Setting signals that flag potential risks in your org's authentication setup, including a signal for the high-risk setting Require MFA for all direct UI logins. Based on customer feedback, the Number of trusted IP ranges signal is recategorized, moving from High-Risk Security Settings to Informational Security Settings to align it better with the current threat model. Your org’s Health Check score may change as these signals are evaluated by Security Health Check based on the Security Health Check baseline you use.

**Where:** These changes apply to Lightning Experience in Enterprise and Unlimited editions with the Security Center add-on license. Security Center is available in Developer Edition at no additional cost.

**When:** This feature is available in October 2026.

**Why:**

Security Health Check adds four signals and recategorizes one signal.

- The new High-Risk Security Setting signal is Require MFA for all direct UI logins
- The three new Medium-Risk Security Setting signals are:
    - Let users verify their identity with a built-in authenticator (passkey)
    - Let users verify with built-in physical security key (passkey)
    - Allow passwordless login with passkeys
- The Number of trusted IP ranges signal is now an Informational Security Setting signal.

**How:**

From Setup, enter Health Check in the search bar. Review the new signals and take action to adjust your org’s security settings if needed. Click **Fix Risks** to cycle through all recommended actions or click Edit next to individual signals.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_important.png)

Important

Security Health Check custom baselines aren’t automatically updated with added signals. If your org uses custom baselines, make sure to update them yourself.

![The Health Check page showing a 94% score. The High-Risk Settings list indicates that the Require MFA for all direct UI logins setting should be enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_shc_new_signals.png)

#### See Also

- [_Salesforce Help_: How Is the Health Check Score Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&type=5&language=en_US)