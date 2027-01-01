---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609656407f458df3667880822058e238c3c76c4dfc3766259d73b930ad40202b
title: Confirm the Voice, Tone, and Personalization of Agent Emails Before They are Sent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_agents_sdr_require_manual_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sdr_require_manual_approval.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df842f1b1103cd4c5ff0db50189781d506f7798f8497e1e056897693c3362148
description: Sellers can now review, edit, and approve agent-generated emails before they are sent. Sales teams can add an agent to their top-of-funnel outreach workflow without ceding control over email content. Prospect owners can review intro, nudge, and reply emails, edit them, and either approve or cancel individual emails.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Confirm the Voice, Tone, and Personalization of Agent Emails Before They are Sent

Sellers can now review, edit, and approve agent-generated emails before they are sent. Sales teams can add an agent to their top-of-funnel outreach workflow without ceding control over email content. Prospect owners can review intro, nudge, and reply emails, edit them, and either approve or cancel individual emails.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Sales Cloud and the Agentforce Lead Nurturing add-on. Setup for agents is available on the desktop site.

**When:** This feature is available beginning February 13, 2026.

**How:** In Lead Nurturing Setup, turn on Require Manual Approval in the agent’s Email settings. If you have already activated a Lead Nurturing agent, create a new agent to enable Require Manual Approval. You can create a new agent with the new configuration and then deactivate the old agent.

![The Require Manual Approval setting in Agentforce Lead Nurturing setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/agentforce_sales_sdr_require_manual_approval_setup.png)

When Require Manual Approval is on, the prospect record owner and their manager see pending agent emails in the Activity Timeline and have up to 14 days to approve each email. The record owner or manager can edit the email before approving it. If Send as Seller is also turned on for the agent, only the record owner can approve emails sent on their behalf.

If both Send as Seller and Require Manual Approval are on in the agent setup, the agent omits the automatic AI disclosure at the beginning of each email because there is now a sales rep in the loop. When Send as Seller is on, only the prospect record owner or their manager can edit or approve the emails being sent on their behalf.

![Edit and approve agent emails in the Activity Timeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/agentforce_sales_sdr_require_manual_approval_timeline.png)

Sales reps can also see the full list of emails awaiting their approval in the Lead Nurturing Control Center. To review, edit, approve, or reschedule one or more emails, select them from the list.

![View, edit, and approve agent emails in the Control Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/agentforce_sales_sdr_require_manual_approval_ctrl_ctr.png)