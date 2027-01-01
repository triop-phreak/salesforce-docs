---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39411776011a8f7428d6ba6b2cf7b9163ce8d0d969e33d35ef7bc5137c5a5fa8
title: Meeting Invitations for Remote Engagement with Microsoft Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_microsoft_teams_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 616de4800bdd704b3638959e53524663435c1f1441d371beeecaf7f4e075a369
description: When you use Microsoft Teams as the service provider for remote engagement sessions, healthcare professionals (HCPs) receive meeting invitations and calendar events based on the visit lifecycle and the invitation delivery method. Review how different scenarios can impact email delivery and calendar events to make sure that HCPs have the correct meeting information.
products:
  - Life Sciences
release: "264"
---
# Meeting Invitations for Remote Engagement with Microsoft Teams

When you use Microsoft Teams as the service provider for remote engagement sessions, healthcare professionals (HCPs) receive meeting invitations and calendar events based on the visit lifecycle and the invitation delivery method. Review how different scenarios can impact email delivery and calendar events to make sure that HCPs have the correct meeting information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The [invitation delivery method that you select in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_settings.htm&release=264.0.0&type=5 "To enable field users to conduct remote engagement sessions with Microsoft Teams, configure settings in the Admin Console. Remote visit settings define how users schedule sessions. Invitation settings control how healthcare professionals (HCPs) receive meeting invitations and calendar events.") determines whether HCPs receive emails and calendar events from Microsoft Teams, Life Sciences Customer Engagements, or both systems. When you send invitation emails from both Microsoft Teams and Life Sciences Customer Engagement, HCPs receive duplicate emails.

If you select not to send invitations for past visits when you configure remote engagement settings for Microsoft Teams:

- Users don’t receive invitation emails or updates for visits scheduled in the past.
- If you send invitation emails with Microsoft Teams, Microsoft Teams calendar events aren’t updated when field users update visits after the scheduled end time.

## New Parent Visits

Creating a parent visit sends an invitation email and creates a calendar event.

## New Child Visits

Adding a child visit sends an invitation email to the child visit’s account. Calendar events differ depending on your invitation delivery method.

- When you send invitations from Microsoft Teams, the account for the child visit is added to the Microsoft Teams calendar event.
- When you send invitations from Life Sciences Customer Engagement, the account is added as an attendee in the body of the calendar event on the sales rep's calendar.

## Updated Visits

Changing a scheduled visit can send one or multiple emails.

- Changing a visit’s start or end time sends an updated invitation email and updates the calendar event with new times.
- Changing a visit’s channel from remote to in person sends a cancellation email and removes the calendar event.
- Changing a visit’s channel to a different service provider for the remote session sends these emails.
    - A cancellation email for the visit with the original service provider
    - An invitation email for the visit with the new service provider
- Updating the account on a parent visit sends a cancellation email and removes the calendar event for the original account. The new account receives an invitation email and a calendar event for the remote session.

## Updates to Visit Attendees

Updating visit attendees sends an updated invitation email. Attendees who were added and removed also receive emails.

Calendar event updates can differ depending on your invitation delivery method. When you send invitations from Life Sciences Customer Engagement, Microsoft Teams calendar events on the sales rep's calendar don’t include attendees. The attendee list is updated in the body of the calendar event.

## Canceled Visits

Deleting a visit sends a cancellation email and removes the calendar event.

## Updates to the Invitation Delivery Method

Updating the invitation delivery method in the Admin Console can impact existing visits when field users update the visit time or attendees.

- If you change the delivery method from Microsoft Teams to Life Sciences Customer Engagement, users receive duplicate emails. Microsoft Teams still sends emails for cancellations and updates.
- If you change the delivery method from Life Sciences Customer Engagement to Microsoft Teams, the visit attendees are added to the Microsoft Teams meeting invitation.