---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d96256e4c27a716dd921582664b7eb28b2739f034ec4a05c868d72162a03391c
title: Event Enrichment Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-enrich-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-enrich-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d4835e1f8c295ca81733e362885ebe156c501c6911e40a33c51e15282b68152
products:
  - Salesforce Platform
---

# Event Enrichment Considerations

Keep in mind these considerations when using enriched change events.

## No Apex Trigger Support

Event enrichment isn’t available in Apex change event triggers.

## Latest Enriched Field Value Returned When Replaying an Event Message

Change event messages are stored in the event bus for a temporary duration. Enriched fields aren't stored with the event message in the event bus. When you retrieve an event from the event bus using a replay option, enriched fields are retrieved from the database and added to the event message before delivery. As a result, if an enriched field is updated after the event was stored, the replayed event message contains the latest value and not the original value for the enriched field. The only exception is when the enriched fields are part of the changed fields for the event. In this case, their values reflect the correct changed values.

## Duplicate Replay ID for Ungrouped Enriched Event Messages

Salesforce sometimes groups event messages when the same change occurs in multiple records of one object during a transaction. For more information, see the `recordIds` field in [ChangeEventHeader Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-event-fields-header.md). However, if change event messages are enriched, single event messages are sent because the external ID field values could be different for each record. Because these event messages are first grouped and then ungrouped, they contain duplicate ReplayId values and only one record ID in the recordIds field. You can still replay those events using the ReplayId option in Streaming API (CometD) or Pub/Sub API. Also, because change event messages aren’t optimistically grouped before being delivered to subscribers, event allocation usage could be higher.

## CampaignMember Change Event

If a CampaignMember is deleted from a campaign, the change event message doesn’t include enriched fields because it’s a hard deletion—the record no longer exists in the database. The system can’t query the enriched field value for that record. However, if a CampaignMember is deleted as part of a cascade delete on the campaign, this deletion is a soft deletion, and the records are in the Recycle Bin. The system can query the soft-deleted record and obtain the enriched fields.

## Gap and Overflow Events

Enriched fields aren’t supported for gap or overflow events.

