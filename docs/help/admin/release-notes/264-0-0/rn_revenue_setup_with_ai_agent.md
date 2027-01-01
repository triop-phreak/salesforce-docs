---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 700903ce85b3a99a7c41a0336a8725859c8245dd15080f33926aab03bbf85d1e
title: Set Up Revenue Cloud in Minutes with an AI Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_setup_with_ai_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_setup_with_ai_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a07a3106259ee88983a5adc6295e67ba48dedac74372c117b8b669a3be791e69
description: Ask an AI agent to set up Revenue Cloud in a new org through a guided conversation. The agent enables Revenue Cloud and sets up the Context Service, Salesforce Pricing, and Product Discovery foundation. It also activates the standard price book and assigns the admin the permission sets that their role requires. What normally takes hours of clicking through Setup now takes about 15 minutes.
release: "264"
---
# Set Up Revenue Cloud in Minutes with an AI Agent (Beta)

Ask an AI agent to set up Revenue Cloud in a new org through a guided conversation. The agent enables Revenue Cloud and sets up the Context Service, Salesforce Pricing, and Product Discovery foundation. It also activates the standard price book and assigns the admin the permission sets that their role requires. What normally takes hours of clicking through Setup now takes about 15 minutes.

**Where:** This change applies to Lightning Experience in Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**Who:** To run the setup, you need a Salesforce admin with these permissions: View Setup and Configuration, Modify All Data, Manage Users, Manage Profiles and Permission Sets, and Assign Permission Sets. Grant Customize Application so that the agent can deploy pricing procedures and page layouts. Provision the Revenue Cloud permission set licenses before setup begins. The agent verifies this first.

**How:** Before you start, set up the org with the Revenue Cloud Advanced license, install Salesforce CLI and your agent tooling, and connect the agent to the org as an authenticated admin user. Then ask the agent to set up Revenue Cloud and confirm the plan it proposes. The agent runs the setup and gives you a summary when it's done.