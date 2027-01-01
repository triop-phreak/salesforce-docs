---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e3e475d4b6ec152bbf869b05080cb72a11b7e6fba962be77732783829241b8b
title: New and Changed Objects in Energy & Utilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_energy_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_energy_new_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41500b2b379b073e12cf8290946a9a84fd42862397159015a2cdf52bddfa5c10
description: Do more with the new objects in Energy & Utilities.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Energy & Utilities

Do more with the new objects in Energy & Utilities.

Store the service site that receives products or services from a cart

Use the new CartItemRecipient object.

Store the site-specific pricing for a single quote line item within a multisite quote group

Use the new QuoteLineRecipientPrice object.

Store a dispatcher-initiated resource callout session linked to a work order or service appointment used to mobilize service resources for emergencies, outages, incidents, or pre-planned work

Use the new ResourceCallOut object.

Store the workforce requirement for a resource callout, defined by pay grade or resource type

Use the new ResourceCallOutRequirement object.

Store the contact priority (rank), the last contact attempt details, and the final response for the association between a resource callout and the service resources eligible to respond

Use the new ResourceCallOutAssignment object.

Store an individual notification attempt made to a service resource for a callout

Use the new ResourceCallOutAttempt object.

Store a collection of locations that are not receiving utility services

Use the new ServiceOutage object.

Store the association between incidents, such as customer-reported issues or sensor alerts, and confirmed grid-level downtime events

Use the new ServiceOutageIncident object.

Store a historical record of every interruption a service point experiences over its lifecycle

Use the new ServiceOutageServicePoint object.

Provide traceability between work orders and the events that prompt them, so you can report on effort spent on reactive maintenance versus proactive projects

Use the new WorkOrderSource object.

Store the association between a milestone and the actions triggered by it

Use the new ObjectMilestoneTask object.

#### See Also

- [Developer Guide: _Energy and Utilities Cloud Standard Objects_](https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/eu_objects_overview.htm)