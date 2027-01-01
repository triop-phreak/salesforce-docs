---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c17996f6631969e5d3a2c5b22cc67c30e6c8571e3c29fea8bf39c3e0fd638b80
title: Step Through Workforce Scheduling Visits With Guided Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_workforce_scheduling_mobile_guided_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_workforce_scheduling_mobile_guided_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0df0023c9ba7b80e44b95dd422eb5f0bb0cf9f12421057a8c47aa5754ecd92e
description: Build guided jobs that help inspectors, code enforcement officers, caseworkers, and other mobile workers complete Workforce Scheduling visits in a consistent sequence. Mobile workers open an assigned visit in the Field Service mobile app and work through its stages, steps, and tasks instead of navigating related records. You can tailor each job to the visit and worker by assigning an active Guided Experience orchestration to the visit's associated service appointment or an assigned resource.
products:
  - Cross Cloud
release: "264"
---
# Step Through Workforce Scheduling Visits With Guided Experience

Build guided jobs that help inspectors, code enforcement officers, caseworkers, and other mobile workers complete Workforce Scheduling visits in a consistent sequence. Mobile workers open an assigned visit in the Field Service mobile app and work through its stages, steps, and tasks instead of navigating related records. You can tailor each job to the visit and worker by assigning an active Guided Experience orchestration to the visit's associated service appointment or an assigned resource.

**Where:** This change applies to Lightning Experience and the Field Service mobile app in Enterprise and Unlimited editions with the Workforce Scheduling add-on license for Agentforce Public Sector. Mobile workers need the Field Service Mobile user license.

**How:** Guided Experience is on by default in Workforce Scheduling orgs. Turn on Performance Priming, prepare mobile-worker access and offline data, and build the Guided Experience data retrieval, background, screen, overview, and orchestration flows in Flow Builder. Assign an active orchestration in the GX Flow Definition field on the service appointment created for a visit or on an assigned resource for worker-specific guidance.

#### See Also

- [_Salesforce Help:_ Guided Experience for Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_guided_experience.htm&language=en_US)