---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eec327136417c356c2cd4e1dd897afb34f4252157a340fd76696682e739bfe3
title: Find a Record in a Collection Without Loop Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_collection_filter_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_collection_filter_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fa2bdf3594599cc72a359590ade4a3dca427fa0e33fd910f36f69ee36b58cdb
description: Get the record that you need from a collection without looping. Create a Collection Filter Criteria resource with filter and sort criteria for your record collection. The resource returns the first matching record when other elements reference it. If you're working with records that contain related records, such as an Apex-defined data type, you can also filter on child relationships. You can use criteria on child records to filter the parent record. Previously, isolating a record from a collection in an autolaunched or screen flow meant chaining loop, decision, and assignment elements together.
products:
  - Cross Cloud
release: "264"
---
# Find a Record in a Collection Without Loop Elements

Get the record that you need from a collection without looping. Create a Collection Filter Criteria resource with filter and sort criteria for your record collection. The resource returns the first matching record when other elements reference it. If you're working with records that contain related records, such as an Apex-defined data type, you can also filter on child relationships. You can use criteria on child records to filter the parent record. Previously, isolating a record from a collection in an autolaunched or screen flow meant chaining loop, decision, and assignment elements together.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available on a rolling basis starting in September 2026.

**Why:** Filtering records by using loop elements is a leading cause of flow performance problems, including CPU run-time limit errors. The Collection Filter Criteria resource type replaces that procedural pattern with a single declarative step that's over 200 times faster than loop elements. Unlike the Collection Filter element, which always returns a collection, Collection Filter Criteria returns a single record, so you can access its fields directly.

**How:** In the Toolbox, click **New Resource** and select **Collection Filter Criteria** as the resource type. Select the collection that you're filtering, then define the sorting and filtering criteria. Set the criteria for the matching record, add child-relationship levels as needed, and define a sort order. The resource returns only the first record that matches your criteria. You can reference the resource directly in later elements, such as a Decision element.

![The Collection Filter Criteria resource window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/rn_automate_flow_collection_filter_criteria.png)