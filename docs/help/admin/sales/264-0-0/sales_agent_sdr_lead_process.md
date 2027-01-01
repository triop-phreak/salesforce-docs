---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68fed31dd4deac501f9f7f1058a70cc9000c636d1af246e0d911635e4df0e636
title: How an Engagement Agent Processes Each Prospect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_lead_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_lead_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d16043eb8f6d81523245a29219f1c0f0702f9db842076e899fc615c1a708bee3
description: Prospects can be assigned to the agent in three ways–when the prospect assignment criteria set within the Engagement Rules in Agentforce Builder are met, by an automated action, or when a sales rep sends a prospect to the agent. The agent takes the prospect through a flexible set of engagement steps. The specific steps taken depend on how the prospect responds. When a prospect is sent to the agent, the record owner doesn't change.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# How an Engagement Agent Processes Each Prospect

Prospects can be assigned to the agent in three ways–when the prospect assignment criteria set within the Engagement Rules in Agentforce Builder are met, by an automated action, or when a sales rep sends a prospect to the agent. The agent takes the prospect through a flexible set of engagement steps. The specific steps taken depend on how the prospect responds. When a prospect is sent to the agent, the record owner doesn't change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement add-on.</td></tr></tbody></table>

For example, in Agentforce Builder, the default assignment criteria for leads are:

- Status = Cold
- Activity = None

The agent takes each prospect through a series of outreach and reply steps. The steps taken are defined in the Engagement Rules set in Agentforce Builder.

Here’s an example of how the agent processes a prospect according to the default settings.

1. When you assign a prospect to the Engagement agent, the agent drafts an initial outreach email based on the lead, contact, or person account record details. The agent schedules and sends the email to the address on the prospect record without delay.
    
    If Send as Seller is on in the agent configuration, the agent sends its emails using the prospect record owner’s email address, signature, and business hours. The record owner must have a working email address connected to Inbox.
    
    If Require Manual Approval is on, the agent adds each email to a queue for approval by the prospect owner or their manager. Emails awaiting review appear in the Activity Timeline and the Engagement Control Center. If Send as Seller is also turned on for the agent, only the record owner can approve emails sent on their behalf.
2. If the prospect doesn’t reply within the Time Between Attempts period set in the Agentforce Builder Engagement Rules, the agent drafts and sends nudge emails until the prospect replies or has reached the Maximum Attempts value set in Agent Builder.
3. If the prospect doesn't reply within 3 days of the final nudge, the agent disengages.
4. If the prospect replies with a question, the agent drafts an answer using the data library. You create a data library by uploading documents about your business in Agent forceBuilder. The answer email includes a meeting link but does not copy the prospect owner. By increasing the maximum number of replies in Agentforce Builder, you can let the agent handle more questions autonomously.
5. If the prospect replies with an off-topic question or comment, the agent drafts and sends a generic reply stating it isn’t able to help with the prospect's question, copies the prospect owner, and disengages. The agent sends no more emails to the prospect.
6. If the prospect replies with interest without requesting a meeting, the agent drafts and sends a reply including a link to book a meeting with the prospect owner and does not copy the prospect owner. The agent will continue to respond to similar prospect replies until the maximum number of replies is reached. If the prospect doesn’t reply for three days, the agent disengages.
7. If the prospect replies and requests a meeting, the agent drafts and sends a follow-up email with meeting time options based on the prospect owner's calendar. The agent copies the prospect owner on the email. The agent considers the prospect handed off to the prospect owner, disengages, and sends no more emails.
8. If the prospect asks not to be emailed again, the agent sets the prospect’s Email Opt Out field to True, stops sending emails, and disengages.