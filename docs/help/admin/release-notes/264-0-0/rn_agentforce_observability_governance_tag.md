---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27bc8c2e8b112dc1e09706f1f97e82894beedae6b67a64c4f17ea2830304352c
title: Grant Observability Access with a Single Tag Access Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_observability_governance_tag.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_governance_tag.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb586bcedd46dea10afd823a25db5fdeee31ef9070dc95115754d9146dd002cf
description: When you provision or upgrade an Agentforce data kit, Salesforce automatically applies the Observability.Agentforce tag to group relevant Data Model Objects (DMOs). Using a single Data Access Allow policy, you can now grant access to all covered DMOs—including any new Observability DMOs added in future updates—without revising the policy. Previously, you had to grant access to each DMO individually.
products:
  - Cross Cloud
release: "264"
---
# Grant Observability Access with a Single Tag Access Policy

When you provision or upgrade an Agentforce data kit, Salesforce automatically applies the `Observability.Agentforce` tag to group relevant Data Model Objects (DMOs). Using a single Data Access Allow policy, you can now grant access to all covered DMOs—including any new Observability DMOs added in future updates—without revising the policy. Previously, you had to grant access to each DMO individually.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Salesforce Foundations or Agentforce 1 Edition. Agent Optimization and Agent Analytics must be enabled.

**When:** This feature is available on a rolling basis for Salesforce orgs upgraded to Winter ’27 starting the week of November 23, 2026.

**Who:** To create the access policy, users need the Data Cloud Architect permission set. To query the data, users need the Data Cloud User permission set and access allowed by the policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

If you already granted access to individual DMOs, create the new Data Access Allow policy so users keep access to those DMOs.

**How:** Salesforce applies the `Observability.Agentforce` tag group automatically. The tag covers DMOs in the Agentforce Analytics and Agentforce Optimization data kits, plus Feedback, RAG Quality Monitoring, and Agent Usage DMOs. It doesn't cover custom DMOs that you create, VoiceCall, or Tenant Consumption Insights.

Salesforce doesn't include a default policy. Create a Data Access Allow policy for `Observability.Agentforce` in each sandbox and production org. A policy might not carry over between orgs.

#### See Also

- [_Salesforce Help_: Agentforce Observability Data Model (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&type=5&language=en_US)