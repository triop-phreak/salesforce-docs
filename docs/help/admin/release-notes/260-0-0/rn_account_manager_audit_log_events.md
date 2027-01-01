---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f9c3e55af2baa141e51d8a0a1546db26a4d9bb228cfbe60e6683ed2c8d38b43
title: Monitor Account Manager Audit Log Events in Log Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_account_manager_audit_log_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_audit_log_events.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92d7744032c40f2fede75f4c9476b700c82b72ac39f98b477ac3d032a124c41a
description: Log Center now publishes Account Manager audit log events, including changes made to users, API clients, and organizations. Use new keyword searches and filters to identify specific field changes or action events within a selected time frame. Audit logs remain available in the previous Account Manager location until the September 23, 2026 release, when they’ll be removed. To retain historical data, download your Account Manager logs before that date.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Monitor Account Manager Audit Log Events in Log Center

Log Center now publishes Account Manager audit log events, including changes made to users, API clients, and organizations. Use new keyword searches and filters to identify specific field changes or action events within a selected time frame. Audit logs remain available in the previous Account Manager location until the September 23, 2026 release, when they’ll be removed. To retain historical data, download your Account Manager logs before that date.

**Where:** This change applies to Account Manager for B2C Commerce.

**Who:** Users with the Log Center External Administrator role have access to all audit log events in the organization or organizations they belong to. Other users only have access to audit log events related to their own account or actions.

**How:** In Log Center, select **Account Manager Audit** from the Events tab. Filter events by organization, actor, target, or event type. For specific keyword and text searches, use the search bar.

![Log Center Events page with Account Manager Audit selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/rn_b2c_account_manager_log_center.png)

#### See Also

- [_Salesforce Help_: View Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_start_log_center.htm&language=en_US)
- [_Salesforce Help_: Account Manager Audit Log Events](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_log_center.htm&language=en_US)