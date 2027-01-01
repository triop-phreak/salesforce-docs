---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e81ccd5c7b712ab1d69c84943149648aabd0b9d6264a1c7e161c030dc94443d
title: Meeting Digest Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/meetings_use_digest_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.meetings_use_digest_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04c38fa6ce6fdc67b4f63005daa7bb53c219cb778a699ea60093d96c2502b51e
description: If you run into problems with Meeting Digest, such as not seeing the Meeting Digest tab or discovering that the meeting information is out of date, review our troubleshooting information.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Meeting Digest Troubleshooting

If you run into problems with Meeting Digest, such as not seeing the Meeting Digest tab or discovering that the meeting information is out of date, review our troubleshooting information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud in: all editions</td></tr></tbody></table>

The Meeting Digest tab isn’t available on event records.

- If you haven’t customized the event page layout, Salesforce uses the Salesforce Meetings default event layout, which includes Meeting Digest and a column to add other components. If you customized the event layout, use the Lightning App Builder to add Meeting Digest to a tab or wide area on the page.

Synced events show out-of-date information in the Meeting Digest.

- If the meeting owner changes the event date in Outlook or Gmail, Salesforce must resync the event to get the latest meeting information. While the resync is taking place, you see a message indicating that the information in the Meeting Digest tab is out of date. Refresh the page or check back later. When the message clears, you know you have the latest information.
- We do everything we can to keep systems up and running smoothly. However, if there’s a Salesforce server connectivity issue, we can’t get the latest information about a synced meeting. Check [trust.salesforce.com](https://trust.salesforce.com/en/) for outage statuses, and check the event record later. When the message clears, you know you have the latest meeting information.

The activity timeline in Meeting Digest looks different than on the related record.

- The activity timeline for activities synced with Einstein Activity Capture is filtered to show only the emails related to the event or the event attendees. Use the filter options to show more activities.

The organizer in meetings synced from a Teams account isn’t correct.

- If a Microsoft Teams channel is added to an event synced from Microsoft Teams, the organizer listed in the synced event in Salesforce Meetings changes to the channel owner.

An invitee from a past event isn’t in the Meeting Digest or there’s no meeting data on the activity timeline.

- In March 2026, storage for event data synced through Einstein Activity Capture moved to the platform. This change required no action but it had an impact to some users. People invited to past events who didn’t have a contact, lead, or user record in Salesforce no longer appear in the Meeting Digest. This only applies to events prior to March 2026. Invitees without records who are included on upcoming events appear in the Meeting Digest. Also, if you’re not included in an Einstein Activity Capture configuration, you can’t see event data on the activity timeline. Ask your Salesforce admin to add you to a configuration, if necessary.