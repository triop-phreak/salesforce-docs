---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40928933639c95839d2d76e9d0585a819df1e9c4823543c3393e0902679a5883
title: Incident Manager Coordinates a Major Incident
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_case_coordinate_major_incident.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_case_coordinate_major_incident.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 135e635ba83877473fb198321d4a9621461511c91e8094293ab68f0f1ca040e1
description: Help an incident manager recognize a critical disruption and hand off a qualified candidate for coordinated major incident response and service restoration.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Incident Manager Coordinates a Major Incident

Help an incident manager recognize a critical disruption and hand off a qualified candidate for coordinated major incident response and service restoration.

## Use Case at a Glance

**Persona:** An incident manager working with a major incident manager and resolver teams

**Job to be done:** Escalate a business-critical incident, establish shared operational context, coordinate resolution work, and keep stakeholders informed

**Starting point:** A high-impact incident in the IT Service Desk that requires broader attention and coordination

**Successful outcome:** The incident is classified appropriately, resolver teams restore and verify service, stakeholders receive clear updates, and follow-up work moves to Problem Management.

This use case follows a critical incident from escalation through recovery. It doesn't replace the canonical procedures for proposing, reviewing, promoting, or closing major incidents. Instead, it shows how an incident manager and major incident manager use one record to make decisions, align responders, and preserve an accountable timeline.

Fulfillers can propose an incident as a major incident for review. Users with elevated major incident authority can promote an incident directly from the incident record without approval. Demoting a major incident requires the Major Incident Manager permission. Keep the proposal and direct-promotion paths distinct. See [Major Incident Management for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_major_incidents.htm&release=264.0.0&type=5 "A major incident is a special type of incident with its own review lifecycle. An incident qualifies as a major incident when it affects multiple users or when it is time-sensitive and requires an immediate fix because multiple business systems are down."), [Review Major Incidents for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_review_maj_inc.htm&release=264.0.0&type=5 "Review proposed major incidents and approve or reject them based on business needs."), and [Demote Major Incidents for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_demote_maj_inc.htm&release=264.0.0&type=5 "Demote a major incident back to a standard incident when the impact is reduced, directly from the Incident record page.").

## Qualify the Disruption

Start with business impact rather than incident priority alone. A major incident affects multiple users or requires an immediate response because multiple business systems are unavailable. Confirm the affected services and users, operational urgency, known dependencies, and evidence from related incidents before escalating.

  
| **Signal** | **Coordination Question** | **Decision** |
| --- | --- | --- |
| Scope | Are multiple users, teams, locations, or services affected? | Continue standard handling or begin major incident qualification. |
| Business impact | Is a critical business operation unavailable or severely degraded? | Document the impact and engage the accountable manager. |
| Urgency | Does delayed restoration increase operational, financial, or compliance risk? | Accelerate response and establish an update cadence. |
| Related incidents | Do similar reports indicate one shared disruption? | Associate relevant records and consolidate investigation context. |
| Recovery complexity | Does restoration require several resolver groups or a controlled change? | Establish coordinated ownership and the appropriate recovery path. |

Use the proposal path when the disruption requires review. Users with elevated major incident authority can use the direct-promotion path when that authority is configured. For qualification and process scope, see [Major Incident Management for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_major_incidents.htm&release=264.0.0&type=5 "A major incident is a special type of incident with its own review lifecycle. An incident qualifies as a major incident when it affects multiple users or when it is time-sensitive and requires an immediate fix because multiple business systems are down.").

## Establish the Major Incident Record

Record a concise justification that explains the impact, urgency, and reason for broader coordination. A proposal goes to review, where a user with the required authority approves or rejects it. Direct Promote skips the review process. Demote returns a major incident to standard incident handling.

Keep the major incident classification lifecycle separate from the operational incident Status. Proposal, approval or rejection, direct promotion, and demotion are classification actions. Operational Status values such as New, In Progress, Resolved, and Closed describe the incident's progress toward restoration and completion. Use the exact lifecycle state labels documented in [Major Incident Lifecycle for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_major_inc_lifecycle.htm&release=264.0.0&type=5 "Learn how a major incident progresses through key stages and how it can be demoted when the impact is reduced.").

Use **Major Incident Status Comments** to record the reason when demoting a major incident. Record investigation updates on the incident by using its feed, related lists, and operational Status. For canonical state and field behavior, see [Major Incident Lifecycle for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_major_inc_lifecycle.htm&release=264.0.0&type=5 "Learn how a major incident progresses through key stages and how it can be demoted when the impact is reduced."). For the review path and optional Problem creation, see [Review Major Incidents for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_review_maj_inc.htm&release=264.0.0&type=5 "Review proposed major incidents and approve or reject them based on business needs.").

## Coordinate Restoration and Communication

After classification, use the incident record as the shared operational source. Identify an owner for each recovery action, bring in the required resolver groups, track decisions and dependencies, and verify that associated incidents represent the same disruption.

For complex work, start a configured swarm so that experts collaborate in one channel. Keep material decisions and resolution evidence on the incident record instead of leaving the diagnostic history only in chat. Agentforce can summarize a Slack swarm and post the summary to the record feed. See [Swarm on Incidents in Slack for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_swarm.htm&release=264.0.0&type=5 "Bring the right people together to solve complex issues in a single, unified forum. Swarming in Slack for IT issues allows fulfillers to quickly create a dedicated Slack channel and pull in all necessary stakeholders and experts. This breaks down communication silos and allows for an effecient approach to problem-solving.") for the canonical collaboration options.

Send stakeholder updates at meaningful changes, such as acknowledgment, confirmed scope, recovery progress, restoration, and closure. Separate confirmed facts from working hypotheses, state the next expected update, and avoid promising a recovery time without evidence. Configured notifications can deliver updates by email, in-app channels, Slack, or Microsoft Teams. See [Notifications for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notifications.htm&release=264.0.0&type=5 "Keep IT teams and employees informed with timely notifications across their preferred communication channels. Admins define message content, timing, recipients, and delivery channels for standard and custom objects, including their related records.").

## Restore, Close, and Transition

Confirm that service is restored for the affected users and systems before changing the incident to **Resolved**. Record the restoration action, verification evidence, remaining risk, and any temporary workaround in **Resolution Summary**. Move the incident to **Closed** when the lifecycle is complete under the team's process.

Major incident classification doesn't replace follow-up investigation. Transition the event to Problem Management for root-cause analysis and preventive work. Automatic Problem creation occurs only when the corresponding major incident setting is turned on; otherwise, create or associate the required Problem through the team's process.

The adoption milestone occurs when the team moves from fragmented response to one coordinated record: qualified classification, accountable recovery work, consistent communications, verified restoration, and an explicit follow-up owner. For canonical incident resolution and association behavior, see [Manage Incidents for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_manage_inc.htm&release=264.0.0&type=5 "Create and manage incident records reported by employees or the incident records created from emails, voice, and chat conversations. Track, investigate, and resolve issues, and link incidents to related records, such as problems and change requests.").

## Confirm That Major Incident Management Is Ready

Before using this journey as an adoption test, confirm that Incident Management is enabled, the approval group is configured, and users have the permissions required for their assigned tasks. Verify that fulfillers can propose incidents for review, that authorized users can review or directly promote them, and that users who demote major incidents have the Major Incident Manager permission. See [Set Up Settings for Major Incidents for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_direct_promote.htm&release=264.0.0&type=5 "Configure settings for major incidents so that critical escalations are handled smoothly by the IT team with minimum disruption and increased transparency.") for canonical setup.