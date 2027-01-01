---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5d05959000010e608ff2e3f55934d124c1a25ca5adf5ea26382e78974435e1f
title: How Event and Video Call Activity Matches to Other Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_event_video_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_event_video_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe9d1ed8994ccb5b0f6c318b9407de0e887e499886e98f31a0f0b07104c9d74d
description: Salesforce matches the invitee on a synced event or attendee video call to your contact and lead records. The activity is linked to related account and opportunity records based on record ownership, how many invitees or attendees connect to a record, and recent activity. The matching logic for events and video calls is the same. It runs automatically each time Salesforce syncs an event or captures a video call, and again when the event or call record is updated.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Event and Video Call Activity Matches to Other Records

Salesforce matches the invitee on a synced event or attendee video call to your contact and lead records. The activity is linked to related account and opportunity records based on record ownership, how many invitees or attendees connect to a record, and recent activity. The matching logic for events and video calls is the same. It runs automatically each time Salesforce syncs an event or captures a video call, and again when the event or call record is updated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note The words _invitee_ and _attendee_ have specific meanings in this context. An _invitee_ is the email address added to an event (although they might not join a call). An _attendee_ is the email address that joins a call (although they might not have been added to the related event).

When an event and a video call are related, Salesforce compares the invitees or attendees individually instead of as an entire group. If every video call attendee is already an invitee on the related event, the video call reuses the event's record associations. If the video call includes attendees who aren't on the event, Salesforce runs the matching logic on those additional email addresses and updates the video call's associations.

Before matching, Salesforce combines the invitees and attendees from a related event and video call into a single group, so the same records are considered no matter which one starts the process. A video call inherits the associations from its related event. Event associations aren't derived from a video call.

Events and video records that include only internal email addresses aren’t synced or considered for matching. If an internal address and external address are detected on a meeting, only the external address is considered for the matching process. Addresses that don't match a user are considered as possible matches for contacts and leads.

## Contact and Lead Records

If an external email address doesn’t match a user record, the system tries to match it first to a contact record and then to a lead record. Only one contact or lead record is matched to each email address.

If multiple contacts share the same email address, this criteria determines the match.

1. Partner account (if enabled): The contact’s related account matches to a preferred or partner account.
2. Account owner: The contact's related account is owned by a matched user.
3. Contact owner: The contact is owned by a matched user.
4. Privacy check: Private contacts owned by a different user are excluded to protect data visibility.

If an address doesn't match a contact, it's checked against leads. Only unconverted leads are considered. If multiple leads share the address, this criteria determines the match.

1. Lead owner: The lead is owned by a matched user.
2. Company: A lead with a Company value is prioritized over one without.
3. As a tiebreaker, the lead is matched based on the activity date and last modified date. The most recent date is prioritized.

The flow can process only up to 50 contact and lead email addresses for matching. If there are more than 50 email addresses, they’re ignored. Contacts are prioritized over leads.

## Account Records

Account records that are related to matched contacts are considered for matching. Salesforce first looks for the account connected to the greatest number of matched contacts.

If no single account stands out, this criteria determines the match.

1. Partner account (if enabled): A preferred or partner account includes a matched contact.
2. Owner: The account is owned by a matched user.
3. Most contacts: The account has the greatest number of matched contacts.
4. Recent activity: The account with the most recent LastActivityDate is prioritized.
5. Last modified: As a tiebreaker, the account with the most recent LastModifiedDate is matched.

If an event or call doesn’t match an account through a contact, the domain from the email address is checked against the Website field on all account records. An account is matched when the email domain or subdomain is found in the website value. For example, the address `user@example.com` matches the website values `www.example.com` and `www.support.example.com`.

## Opportunity Records

After events and video calls match to contacts and accounts, opportunity records are considered. Salesforce first identifies the accounts connected to the greatest number of matched contacts and then looks for an opportunity connected to the greatest number of those contacts. If one opportunity has the most, that opportunity is matched.

Otherwise, opportunities are matched in two stages. If either stage returns multiple eligible opportunities, Salesforce applies opportunity ownership, account ownership, activity-date, creation-date, open-status, close-date, recent-activity, and last-modified criteria to select one.

1. Contact role matching: An opportunity is matched through a contact who has any contact role on the opportunity.
2. Account-based matching: If no opportunity is matched through a contact role and an account is already matched, the opportunity is matched through the related account.

When an event or call matches both an account and an opportunity, the opportunity relationship takes precedence.

## How Records Are Linked

An event or video call can relate to several people at once, but it can relate to only one primary record. Salesforce uses this priority order.

1. An opportunity, when one is matched.
2. An account, when no opportunity is matched.

When neither an account nor an opportunity matches, the primary related record is left empty. When an account is matched, Salesforce stores it separately, even when an opportunity is the primary related record.

## Customize Matching Rules

The Relate Event and Video Call to Records flows control event and video call record matching. The flows are added when you turn on Momentum. You can edit the default actions by using [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US&type=5). For specific use cases, use Apex to create custom matching rules. For example:

- Block logging certain calls based on information available in the flow.
- Skip or change the object records to match and use, for example, custom objects.
- Create your own tiebreaker if the flow matches a call to multiple records.