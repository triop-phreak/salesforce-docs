---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 835cc886109035d742e716c79715ff10f15148101c67e4a405dcb92aeda18fdd
title: Classify Fields by Sensitivity and Other Key Attributes in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_classify_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_classify_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3739baeb492e540f26043637ba807a41501f43672388cd30e9253fb794c12d9d
description: Assign and manage field classifications for fields across all objects in your connected orgs from Security Center. Classify fields individually or in bulk with sensitivity levels, compliance categories, data ownership, and more.
products:
  - Cross Cloud
release: "264"
---
# Classify Fields by Sensitivity and Other Key Attributes in Security Center

Assign and manage field classifications for fields across all objects in your connected orgs from Security Center. Classify fields individually or in bulk with sensitivity levels, compliance categories, data ownership, and more.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Security Center add-on license. Security Center is available in Developer Edition at no additional cost.

**When:** This feature is available in mid-September 2026.

**Why:** Use the Field Classification tool to:

- Identify which fields potentially contain sensitive or regulated data, then assign appropriate sensitivity levels, compliance categories, and ownership before an audit or compliance review.
- Track data ownership by assigning a responsible user or group to fields, making accountability explicit across your org ecosystem.
- Use fill rates and advanced filters to identify high-use fields that carry compliance risk, and flag sparse or unused fields as candidates for deprecation.
- Monitor classification trends across parent and tenant orgs to catch gaps as data and policies evolve.

![Security Center Field Classification feature's Fields list with Account fields classified.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_field_class_with_filters.png)

**How:** Open Security Center from the App Launcher and click Tools to show Field Classification.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note We run a one-time job to populate the lists of objects and their fields in your environment. It can take up to 24 hours before the job is run.

Customize and filter your view as needed. Select fields and click **Update Selected Fields** to classify fields according to the attributes that apply.