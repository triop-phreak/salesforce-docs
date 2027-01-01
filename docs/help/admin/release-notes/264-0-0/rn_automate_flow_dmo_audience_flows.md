---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3270e8ac5e5b8f70554d6157cb8c3381da0503ad53c4bc36309a6332b10838d8
title: Source Audience Flows Directly from Data 360 Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_dmo_audience_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_dmo_audience_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fd188b5d0bf83f6e2f93534e81c3dc00a0b50eeb0052ce7c51c0c72ab19ac72
description: Use any data model object (DMO) that includes a reference to an Individual as the source for a scheduled audience flow. Previously, the only way to reach an audience shaped by DMO data was to build a segment or an activation. To reference fields from a related DMO in message content or flow logic, configure a Data Lookup resource. A Data Lookup is a named query against a foreign-key-linked DMO, available throughout the flow.
products:
  - Cross Cloud
release: "264"
---
# Source Audience Flows Directly from Data 360 Data Model Objects

Use any data model object (DMO) that includes a reference to an Individual as the source for a scheduled audience flow. Previously, the only way to reach an audience shaped by DMO data was to build a segment or an activation. To reference fields from a related DMO in message content or flow logic, configure a Data Lookup resource. A Data Lookup is a named query against a foreign-key-linked DMO, available throughout the flow.

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions.

**Who:** To create or edit an audience flow sourced from a DMO, users need the Create or Modify Record Query Flows permission. Salesforce adds this permission to the Marketing Manager and Marketing Admin permission sets.

**Why:** DMO-sourced audience flows give you a lighter-weight path from Data 360 data to a scheduled customer message without having to build a segment or activation. Use them when you don't need the full expressiveness of segmentation. Common use cases:

- Reach an audience defined by a DMO where each row represents a person to message, such as one row per active contract, subscription, or registration.
- Send a separate message for each row an individual appears on, rather than collapsing to one message per person.
- Use related DMO fields, such as product name or contract end date, in flow content and logic without pre-joining the data into a segment.
- Re-enter individuals on recurring schedules when a new qualifying related record appears in the DMO, so that each related record produces its own send.

**How:** In Flow Builder, create or open an audience flow. For the audience source, select **Record**, then **Data 360 Object**, and then select an object. Select the Individual Reference Field from your DMO that identifies the individual that the flow uses for its audience. To make related DMO data available, select **Related Record** and configure a **New Data Lookup** resource for foreign-key-linked DMOs. Then set the flow's schedule. Select **Individual** or **Individual and Related Record** as the re-entry criteria to control how the flow evaluates uniqueness across recurring runs.