---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f826e8a5e4ad7ff64bd36824ba166af2c4eb4c12f3b0f77947eaa8bee020895e
title: Retrieve an Object and Its Related Records as Hierarchical Data in Get Records (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_get_records_element_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_get_records_element_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7f027982ef21baac1b6808d3dc29cb4c0d7cd13826877585bc7e567bf50dd6c
description: Use a single Get Records element to get a hierarchy of related records, rather than a loop that runs Get Records for each record. Updated labels now describe the feature as a hierarchical data structure instead of as related records.
products:
  - Cross Cloud
release: "264"
---
# Retrieve an Object and Its Related Records as Hierarchical Data in Get Records (Beta)

Use a single Get Records element to get a hierarchy of related records, rather than a loop that runs Get Records for each record. Updated labels now describe the feature as a hierarchical data structure instead of as related records.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Hierarchical data in Get Records elements is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer’s sole discretion.

**How:** In an autolaunched flow (no trigger), add or open a Get Records element and turn on **Hierarchical Data Structure (Beta)**.

![Get Records of This Object section of Get Records element with Hierarchical Data Structure turned on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/rn_automate_get_hierarchical_data.png)

In the View Data Structure (Beta) section, click **Edit**, and then define your data structure in Edit Objects and Fields (Beta).

![Cases defined as hierarchical records of the Account object in the Edit Objects and Fields window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/rn_automate_define_hierarchical_data.png)

If you turn on **Hierarchical Data Structure (Beta)** but don’t add child objects, it turns off automatically when you return to the Get Records panel.