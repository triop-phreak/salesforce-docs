---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4817106b7afd86a48deaae5af2cb4a4dbcb34d87709ef8c6b854ef8a716d3f4b
title: Event Management Participant Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_participant_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0b49576efd50086191c6384c95c1229bc468cc538130022addbf24781bf066
description: "In Event Management, Managed Event records are shared in two ways: territory-based sharing, where access is granted to all users in a participant’s territory, and user-level sharing, where access is granted to an individual user."
products:
  - Life Sciences
release: "264"
---
# Event Management Participant Sharing Rules

In Event Management, Managed Event records are shared in two ways: territory-based sharing, where access is granted to all users in a participant’s territory, and user-level sharing, where access is granted to an individual user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Territory-Based Sharing

When users with organizer, coorganizer, and coordinator participant roles are invited to an event and they accept the invite, the MngEventParticipantSharingHandler trigger handler fetches the active territory associated with the user and creates Managed Event Territory records. The creation of Managed Event Territory records in turn triggers the MngEventTerritorySharingHandler handler and Managed Event Share records are created for all users of the territory.

## User-Level Sharing

When a user with an approver or host organizer participant role is invited to an event and they accept the invite, the Managed Event Share records are created specifically for that user.

Note that only colleague type participants can trigger sharing logic.

## Exception

No sharing records are created for attendee, expert, and contributor roles.

## Invitation Requirement

The record sharing criteria involves the following invitation-related clauses.

- On the Managed Event Participant record, the Send Invitation checkbox must be selected.
- On the Managed Event Participant record, the Participant Response must be “Accepted”.

Invitation must be sent and accepted for organizer, coorganizer, and approver roles to get the sharing records, whereas coordinators and host organizers have no invitation requirements.

| Role | StandardRole | Sharing Type | Invitation Required | Creates |
| --- | --- | --- | --- | --- |
| Organizer | Organizer | Territory | Yes | MngEventTerritory and MngEventShare (territory users) |
| Coorganizer | Coorganizer | Territory | Yes | MngEventTerritory and MngEventShare (territory users) |
| Coordinator | Coordinator | Territory | No | MngEventTerritory and MngEventShare (territory users) |
| Approver | Approver | User-Level | Yes | MngEventShare (specific user) |
| Host Organizer | HostOrganizer | User-Level | No | MngEventShare (specific user) |
| Attendee | Attendee | None | N/A | No sharing |
| Expert | Expert | None | N/A | No sharing |
| Contributor | Contributor | None | N/A | No sharing |