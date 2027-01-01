---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25324e3eb43b24706d7bec65b8f0a4173d658dd4804ba09286534b5eacb4c48a
title: Enhance Real-Time Data Graph Queries with Out-of-the-Box Contact Lookup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_ootb_contact_point_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_ootb_contact_point_dg.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f94cf6eb2bcd39d5dff185bb1cf20f7068a017b89fe0b708ea8422c64445cde7
description: Query unified data graphs using common contact keys like email and phone numbers, independently of your specific identity resolution rules. Previously, querying Data Graphs required specific identifiers defined in identity resolution rules. With Out-of-the-Box (OOTB) Contact Lookup, you can retrieve real-time data graphs using a single email address or a single phone number per request.
products:
  - Cross Cloud
release: "262"
---
# Enhance Real-Time Data Graph Queries with Out-of-the-Box Contact Lookup

Query unified data graphs using common contact keys like email and phone numbers, independently of your specific identity resolution rules. Previously, querying Data Graphs required specific identifiers defined in identity resolution rules. With Out-of-the-Box (OOTB) Contact Lookup, you can retrieve real-time data graphs using a single email address or a single phone number per request.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available starting in May 2026.

**Why:** A lookup can return multiple data graphs. For example, if the same email address is associated with more than one real-time data graph, the response includes all matching data graphs. This capability supports multiple data graph lookups in a single call, but only one contact key (one email or one phone number) is allowed per request.

#### See Also

- [_Salesforce Developer_: Get Data Graph Data with Lookup Keys](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-data-graphs-lookup.html)