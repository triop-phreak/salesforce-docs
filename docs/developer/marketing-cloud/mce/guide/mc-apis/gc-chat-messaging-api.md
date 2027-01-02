---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9707012c74033abebda7afab42dcebedc17c64f32cc66e1198de23cbf303f1c4
title: GroupConnect Chat Messaging API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/gc-chat-messaging-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/gc-chat-messaging-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 521c8db62bb293411a25e8ac09496c48269595bc3835a3419afb1ad31825d037
products:
  - Marketing Cloud Engagement
---
# GroupConnect Chat Messaging API

Send real-time event-based messages to your users in Facebook Messenger and LINE.

## Use Cases

- Send Account Updates - Send a message when changes occur in the user account.

  - Profile
  - Preferences
  - Settings
  - Membership status
  - Password

- Send Payment Updates

  - Send a receipt
  - Send an out-of-stock notification
  - Notify an auction has ended
  - Send a status change on a payment transaction

- Send Shipping Updates

  - Product is shipped
  - Status changes to in-transit
  - Product is delivered
  - Shipment is delayed

- Send Reservation Updates

  - Itinerary changes
  - Location changes
  - Confirm cancellation
  - Cancel hotel booking
  - Car rental pick-up time changes
  - Confirm upgrade

- Send Transportation Updates

  - Flight status changes
  - Ride is canceled
  - Trip is started
  - Ferry has arrived

- Send Ticket Updates

  - Concert start time changes
  - Event location changes
  - Show is cancelled
  - Refund opportunity is available

## Known Limitations

- This API can’t automatically create contacts.
- This API can’t use content templates from Content Builder.
- API send reports aren’t available.
- This API addresses only install package permissions.

## Related Items

Review the [Facebook Messenger Platform Policies](https://developers.facebook.com/docs/messenger-platform/policy/policy-overview) before you send messages using Facebook Messenger.
