---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4f4a50b46ff77ea4277ff2569f1aa0dda6f06ce95ffe7a3ae7d97e4a05447d8
title: Customize the Sequence Number on Waitlist Participant Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_customize_waitlist_participant_card_sequence.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_customize_waitlist_participant_card_sequence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24ee67b7368b68fdf6dc27a4c74a5c9e0be639969ff4ba81a3367d0b81a12199
description: Use a custom field on the waitlist participant object to replace the system-generated 1, 2, 3 prefix on waitlist participant cards. Lobby Management renders whatever value the mapped field contains, so your business logic decides what each card shows.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Customize the Sequence Number on Waitlist Participant Cards

Use a custom field on the waitlist participant object to replace the system-generated 1, 2, 3 prefix on waitlist participant cards. Lobby Management renders whatever value the mapped field contains, so your business logic decides what each card shows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

By default, Lobby Management shows a system-generated index — 1., 2., 3. — in each waitlist participant card header. When you map a custom field on the waitlist participant object, Lobby Management replaces the index with the field’s value.

## Plan Your Custom Field

Plan how Lobby Management reads your custom field:

- Lobby Management displays whatever value your custom field contains. Implement backend logic, typically an Apex trigger on the waitlist participant record, to calculate the position you want shown and write it to the custom field. For information about writing triggers, see [Apex Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm).
- To create a custom field on the waitlist participant object, see [Add Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US). Ensure that the field is of the type **Text** or **Number**.

## Reorder Participants

By default, Lobby Management doesn't sort or position participants on the waitlist based on the mapping. Move a participant on the waitlist from a trigger or Apex class. Use the Waitlist Participants Connect API from your trigger or Apex class to move a participant to a specific position, the top, or the bottom of the waitlist.

For more information, see [Waitlist Participants](https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/connect_resources_scheduling_waitlist_participants.htm)