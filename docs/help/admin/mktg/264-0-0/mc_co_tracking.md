---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ad13eb2b6ec0360c7a3ec5295aaeddd304bb4b8a3efcae80720ea260cc9b761
title: Tracking and Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c13d1a9914a4aea4811c25497cf76a15a8f4e992a9657288404d61230b6099ab
description: Marketing Cloud Connect for Marketing Cloud Engagement tracking information is located in multiple places in Sales or Service Cloud. Use tracking data directly from Engagement for your business-critical processes. Marketing Cloud Connect tracking data is a subset of all tracking data available for a send and is a replication of data from Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Tracking and Analytics

Marketing Cloud Connect for Marketing Cloud Engagement tracking information is located in multiple places in Sales or Service Cloud. Use tracking data directly from Engagement for your business-critical processes. Marketing Cloud Connect tracking data is a subset of all tracking data available for a send and is a replication of data from Engagement.

- Single-send objects, such as Lead, Contact, and Person Account records, provide tracking information about individual records. Go to a specific lead, contact, or person account to view tracking for a single send. Two related lists provide detailed information about Individual Email Results and Email Sends for that specific record.
- The Email Sends tab provides a record of each email send with tracking information.
- The Send Analytics tab provides reports on historical and time-based engagement for aggregate, email, or subscriber data.

Types of tracking include:

- Aggregate Level
    
    This tracking provides a comprehensive summary of email send statistics and is available on the Email Send record.
- Individual Level
    
    This tracking provides email performance information at the Contact or Lead level. It’s viewed in the Individual Email Result record, accessible from the Related List on the Email Send record or from the Contact or Lead record.
- Track Link Details
    
    This optional data on individual lead or contact link tracking, such as links clicked, is stored in the CRM and it consumes more storage. Link Level Detail is also tracked at the aggregate level.
- Track Sent Events
    
    This optional data on individual subscriber-level tracking data is stored in the CRM after an email is sent. This tracking option can consume a large amount of data. If this option isn’t selected, the data is stored in the CRM after a subscriber opens an email or clicks a link.

Tracking data returned to Sales Cloud from Engagement doesn’t count toward API limits.

Here's a list of returned tracking tables.

- Aggregate: SOAP and Rest APIs - Not Counted
- Individual Email Results: SOAP and Rest APIs - Not Counted
- Aggregate Link-Level Details: SOAP and Rest APIs - Not Counted
- Individual Link-Level Details: BULK API - Not Counted