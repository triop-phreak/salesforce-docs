---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 646a9187d923a05037042329b56e9d68c1964bd807dbf900449f1166cffeddb1
title: Protect Margins by Routing Discount Approvals on Quotes with an AI Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_discount_approval_routing_with_ai_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_discount_approval_routing_with_ai_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 477022a22a2874088db90b340071628cad083b5ed10ab6b95055e2a9616645ea
description: Use an AI agent to build a discount-approval process on quotes in Revenue Cloud with Advanced Approvals so every deal gets the right sign-off before it closes. The agent routes deals by discount size, escalates the largest discounts to a second approver, and auto-approves deals within policy. Before any submission, the agent previews routing at several discount levels so you can confirm that each deal reaches the right approver.
release: "264"
---
# Protect Margins by Routing Discount Approvals on Quotes with an AI Agent (Beta)

Use an AI agent to build a discount-approval process on quotes in Revenue Cloud with Advanced Approvals so every deal gets the right sign-off before it closes. The agent routes deals by discount size, escalates the largest discounts to a second approver, and auto-approves deals within policy. Before any submission, the agent previews routing at several discount levels so you can confirm that each deal reaches the right approver.

**Where:** This change applies to Lightning Experience in Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**Who:** To build and deploy the approval flow, you need the View Setup and Configuration and Customize Application permissions, along with the Advanced Approvals permission sets.

**How:** With your org authenticated to Salesforce CLI and no approval flows yet in place, describe your discount rules to an AI agent in plain language. The agent reads your Advanced Approvals state and builds an auto-launched flow approval process. The flow also includes a Smart Approvals rule that auto-approves within-policy deals and skips the work item. For exceptions, an Override Approval Work Item action runs only when the work item's status is Assigned.