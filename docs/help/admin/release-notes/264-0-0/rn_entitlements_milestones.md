---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3faa69367ea158afa481d62818ecb40a12ceb71a2070af430cf68c382a87e40f
title: Entitlements and Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_entitlements_milestones.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_entitlements_milestones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa64c2f31bdd20e96ca727c295cc3b694431664b36cce2ffa0608c6be83b2c55
description: Delete case milestones so records only include milestones relevant to the case. Keep case views accurate and avoid storage bloat from outdated or wrongly associated milestones.
products:
  - Cross Cloud
release: "264"
---
# Entitlements and Milestones

Delete case milestones so records only include milestones relevant to the case. Keep case views accurate and avoid storage bloat from outdated or wrongly associated milestones.

- **[Reduce Storage Bloat and Keep Records Clear by Deleting Outdated Case Milestones](https://help.salesforce.com/s/articleView?id=release-notes.rn_entitlements_deleting_outdated_case_milestones.htm&release=264.0.0&type=5)**  
    Delete case milestones in bulk through Data Loader or programmatically via Apex to reclaim data storage consumed by outdated milestone records. Previously, milestone records accumulated indefinitely on cases, with no supported way to delete them. This resulted in higher storage costs for high-volume organizations. Now, you can delete outdated milestones, such as when a case is reclassified and earlier milestones become irrelevant.
- **[Catch SLA Breaches Before They Happen with Multichannel Alerts](https://help.salesforce.com/s/articleView?id=release-notes.rn_entitlements_multichannel_alerts.htm&release=264.0.0&type=5)**  
    Keep service reps, supervisors, and admins notified about SLA milestone events on cases, incidents, problems, work orders, and other Entitlement-based records through Slack, email, in-app notifications, and Microsoft Teams. Reps get alerts when a milestone approaches breach so they can act in time, and supervisors get looped in through team channels to step in when reps need help. Admins control which events trigger alerts, who receives them, and what each notification includes.