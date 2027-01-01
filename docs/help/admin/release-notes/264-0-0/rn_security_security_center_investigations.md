---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aecd88406df9454bd44f7c5e813127e2d8d0fd956c75759fe2be3d9891dd2168
title: Monitor and Remediate Security Threats with Security Investigations in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_investigations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_investigations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3f2196a611c617ece5692f316298bef13e076e1185fe4b6d572d5f3adbe8dbd
description: Track and manage security detections, such as credential stuffing, login anomalies, and API anomalies, from first alert to remediation. Each investigation follows a remediation plan that guides you through the steps to contain and resolve the threat. To test your plans, steps, and process, you can generate a test threat detection event.
products:
  - Cross Cloud
release: "264"
---
# Monitor and Remediate Security Threats with Security Investigations in Security Center

Track and manage security detections, such as credential stuffing, login anomalies, and API anomalies, from first alert to remediation. Each investigation follows a remediation plan that guides you through the steps to contain and resolve the threat. To test your plans, steps, and process, you can generate a test threat detection event.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Security Center add-on license. Security Center is available for free in Developer Edition.

**When:** This functionality is available in November 2026.

**Who:** Users need the View Security Center Pages permission to view the Security Investigations tab and the Configuration pages. Users need the Manage Security Center permission to create and edit remediation steps and plan versions.

**Why:** As you complete plan steps, an investigation moves through a series of stages: Detected, Triaging, Investigating, Validated Threat, Containment, and Remediated. The Security Investigations dashboard shows where every investigation stands. Not every detection turns out to be a threat, so some investigations don't reach the final stages.

![Security Investigations dashboard showing investigations in six stages, with some marked as test investigations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_security_investigations_dashboard.png)

**How:** On the Security Investigations dashboard, click an investigation card or link to open its detail page. From there, take each action in the associated remediation plan and mark the step complete. The investigation moves to the updated stage on the Security Investigations tab.

#### See Also

- [_Salesforce Help:_ Manage and Monitor Security Investigations in Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations.htm&type=5&language=en_US)