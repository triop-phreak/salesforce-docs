---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebb7d60ddfc4991075a52e34b1794a1db8e9cbd0812889305d4b5a8716e88937
title: Attendee Quota
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_attendee_quota.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_attendee_quota.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f049fb4a48a0781c7589662d13234973300da61e33e410b4a2ac6ab4950e9f
description: Manage the scale of an event by implementing participant invitation quotas. Define the number of managed event participants that the user, who is assigned the colleague participant role and the contributor participant type, can add to an event.
products:
  - Life Sciences
release: "264"
---
# Attendee Quota

Manage the scale of an event by implementing participant invitation quotas. Define the number of managed event participants that the user, who is assigned the colleague participant role and the contributor participant type, can add to an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Exemption

Configure the managed event participant’s responses that indicate that the invite is excluded from being counted in the colleague’s invitation quota. Select the relevant statuses in the Colleague Invitation Quota Exempt Status multi-select picklist field in Field Event’s profile-level Admin Console configurations.

## Setup

Make sure you add the Default Invitation Quota field to the Managed Event’s page layout.

## How Attendee Quota Works

- When the user adds a value to the Default Invitation Quota field, the MngEventPtcpSetAttendeeQuotaHandler trigger handler automatically updates the colleague’s invitation quota accordingly.
- When the user adds a new Managed Event Participant record with the participant type as colleague and the participant role as contributor, or when the user updates the participant type and role of an existing Managed Event Participant record to colleague and contributor, the MngEventPtcpSetAttendeeQuotaHandler trigger handler updates the Managed Event Participant’s Invitation Quota field to reflect the Managed Event’s Default Invitation Quota value.
- When a colleague invites an attendee to an event, the MngEventParticipantInvitedByHandler trigger handler updates the attendee Managed Event Participant record’s Invited By field to show the colleague’s Managed Event Participant record.
- When a colleague invites an attendee to an event, the AttendeeQuotaCountOfAttendeesHandler trigger handler updates the Current Invitation Count in the colleague’s Managed Event Participant record.
- If a colleague’s Current Invitation Count exceeds the Invitation Quota assigned to them, the system flags the violation in two ways
    - On the web: The action is blocked with an error message.
    - On mobile: The action is allowed, but in the Managed Event Participant record of the attendee who was added after the quota was exceeded, the Invitation Quota Discrepancy Reason field is marked as “Quota Exceeded”.