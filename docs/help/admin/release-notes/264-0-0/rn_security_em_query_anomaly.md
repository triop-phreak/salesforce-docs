---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de55ba599b770bf74d374ae25d32c9584937b1b6c63745231ce9c6dd10129a54
title: Detect Unusual Data Access Patterns with Query Anomaly (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_em_query_anomaly.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_query_anomaly.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cd7fad79b59ace86c0b66b9837c2d9f09f88af4117737e37fe77e6171c3a4ad
description: Universal Anomaly Event now includes a Query Anomaly subtype. The event captures when data is accessed in a way that departs from typical behavior, such as querying from an unfamiliar network, or reaching objects they don’t normally touch. Each capture includes who was involved, where the access came from, what was accessed, and a plain-language summary of why it was flagged.
products:
  - Cross Cloud
release: "264"
---
# Detect Unusual Data Access Patterns with Query Anomaly (Beta)

Universal Anomaly Event now includes a Query Anomaly subtype. The event captures when data is accessed in a way that departs from typical behavior, such as querying from an unfamiliar network, or reaching objects they don’t normally touch. Each capture includes who was involved, where the access came from, what was accessed, and a plain-language summary of why it was flagged.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Universal Anomaly Event Query Anomaly subtype is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Who:** This change is available to users with the Event Monitoring or Salesforce Shield license.