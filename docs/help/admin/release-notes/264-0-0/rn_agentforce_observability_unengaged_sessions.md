---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62ae6bc5d5903b4c7ed1cc8f1c8877cf7e1277ebc728ccc7a56e6da285f30e86
title: Sessions With No Customer Message Are Now Unengaged
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_unengaged_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_unengaged_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7ca99b0f727d9bec9c636a5e7190925eace83210a9aa7d6f45257153e45be57
description: A session is engaged only when the customer sends at least one message. Sessions with no customer message now appear as Unengaged instead of Abandoned, and Abandonment, Deflection, and Escalation rates are calculated from engaged sessions only.
products:
  - Cross Cloud
release: "264"
---
# Sessions With No Customer Message Are Now Unengaged

A session is engaged only when the customer sends at least one message. Sessions with no customer message now appear as Unengaged instead of Abandoned, and Abandonment, Deflection, and Escalation rates are calculated from engaged sessions only.

**Where:** This change applies to Agentforce Observability in Lightning Experience in Enterprise, Performance, and Unlimited Editions with Salesforce Foundations or Agentforce 1 Edition. Agent Analytics must be enabled.

**When:** This functionality is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of November 23, 2026.

**Who:** To use Agentforce Observability, users need the Access Agentforce Optimization and Data Cloud User permission sets.

**Why:** Previously, a session could count as engaged even if the customer never sent a message, as long as the agent ran an action. Those sessions appeared as Abandoned or “Not set.” Now, a session is engaged only when the customer sends at least one message. Sessions with no customer message are Unengaged, so your rates reflect real conversations.

**How:** Review these changes in your Agent Analytics dashboards and session views. You can also query the **Session Outcome** field in the Agentforce Analytics Foundations semantic data model.

- Engagement means at least one customer message. It no longer depends on whether the agent ran an action.
- Sessions with no customer message appear as **Unengaged**. They no longer appear as Abandoned or “Not set.”
- **Abandon Rate**, **Deflection Rate**, and **Escalation Rate** are calculated from engaged sessions only.
- Each session is counted in one outcome only: Escalated, Unengaged, Deflected, Abandoned, or Not Resolved, Not Abandoned. Unengaged sessions are excluded from the rates.
- The outcome previously called Ambiguous is now called **Not Resolved, Not Abandoned**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Abandoned session counts and these rates can change after the update, because sessions with no customer message are no longer included. If you customized any of these calculated fields, check your overrides against the new definitions. They aren’t updated automatically.