---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60985365452a92c7ab1731e2db0c5fdd3ef9589c4bad4ea5d61835bfcbe48c4a
title: How Email, Event, and Video Data Match to Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_how_data_matches.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_how_data_matches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77150e0d746c4efa3d51bf5e7c724d2e4407c702ae4bd9eca1412338b5b0e4cb
description: Momentum saves email message, calendar event, and video call data as Salesforce records. Two flows run automatically to analyze and associate these records with a relevant user, contact, or lead record and, if available, an account and opportunity record. When an event, email message, or video call record is updated, the matching flows run again. The default matching logic considers record ownership, recent activity, and other factors to connect newly captured data and activity to the existing data.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Email, Event, and Video Data Match to Records

Momentum saves email message, calendar event, and video call data as Salesforce records. Two flows run automatically to analyze and associate these records with a relevant user, contact, or lead record and, if available, an account and opportunity record. When an event, email message, or video call record is updated, the matching flows run again. The default matching logic considers record ownership, recent activity, and other factors to connect newly captured data and activity to the existing data.

When you set up Momentum, Salesforce adds these flows to control the record matching process: One flow matches email records to other records, and the other flow matches event and video call records. Although these flows are separate, their matching logic is similar. You can customize each flow’s matching logic.

Events and video calls are managed in one flow because events are required for recording video calls. These two record types are closely connected, but email messages can be managed independently. Having two flows, one for email and a separate one for events and video calls, means that you can customize and manage the matching logic separately.

- **[How Email Data Matches to Other Records](https://help.salesforce.com/s/articleView?id=sales.mci_email_matching.htm&release=264.0.0&type=5)**  
    Momentum tries to associate each email address in the From, To, and CC fields to a user, contact, or lead record. The addresses and related activity are also matched with account and opportunity records. The default matching logic considers record ownership, recent activity, and other factors to connect new addresses and activity to your existing data.
- **[How Event and Video Call Activity Matches to Other Records](https://help.salesforce.com/s/articleView?id=sales.mci_event_video_matching.htm&release=264.0.0&type=5)**  
    Salesforce matches the invitee on a synced event or attendee video call to your contact and lead records. The activity is linked to related account and opportunity records based on record ownership, how many invitees or attendees connect to a record, and recent activity. The matching logic for events and video calls is the same. It runs automatically each time Salesforce syncs an event or captures a video call, and again when the event or call record is updated.