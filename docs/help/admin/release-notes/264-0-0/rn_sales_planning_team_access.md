---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19e6bb7ca254b742a516f08d92fdb1a0064477aac7628830a22d46cb54bec6b4
title: Give Planning Teams Edit Access to Alignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_planning_team_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_planning_team_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7765c019cb374a0dd330f1a34e608307bf776d9adc5c24463b14abfdae6909
description: Add a user to the planning team for a segment or for an entire sales plan, and grant Territory Planning access. When that user opens a segment they can access, they can edit the alignments for that segment.
products:
  - Cross Cloud
release: "264"
---
# Give Planning Teams Edit Access to Alignments

Add a user to the planning team for a segment or for an entire sales plan, and grant Territory Planning access. When that user opens a segment they can access, they can edit the alignments for that segment.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. A Sales Planning add-on license is required.

**When:** This change is available in sandbox orgs in late October 2026 and in production orgs in early November 2026.

**How:** From a sales plan segment or from Territory Planning Home, add a team member to the planning team and grant Territory Planning access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note When you remove a team member from a planning team after they have accessed the shared alignment, Salesforce changes their access from **Edit** access to **Comment** access. To remove their access entirely, update sharing on the alignment.