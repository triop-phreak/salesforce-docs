---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a40631bbb94c1f5a3cf5cccfe018f1fd4eb0841dbb123153633a8e7e92ddd91e
title: Work with Your Engagement Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_work_with.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_work_with.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92230b44116941d5786ae2244304a97b00167365f7e9e9d9213cdbc392bf5039
description: In addition to the prospect assignment rules in Agentforce Builder, sales reps and managers can send leads, contacts, and person accounts to the agent manually or with automated actions.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Work with Your Engagement Agent

In addition to the prospect assignment rules in Agentforce Builder, sales reps and managers can send leads, contacts, and person accounts to the agent manually or with automated actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Lead Nurturing add-on.</td></tr></tbody></table>

- **[How an Engagement Agent Processes Each Prospect](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_lead_process.htm&release=264.0.0&type=5)**  
    Prospects can be assigned to the agent in three ways–when the prospect assignment criteria set within the Engagement Rules in Agentforce Builder are met, by an automated action, or when a sales rep sends a prospect to the agent. The agent takes the prospect through a flexible set of engagement steps. The specific steps taken depend on how the prospect responds. When a prospect is sent to the agent, the record owner doesn't change.
- **[Assign Prospects to an Engagement Agent Manually](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_assign_manually.htm&release=264.0.0&type=5)**  
    In addition to using assignment rules in the Engagement agent settings in Agentforce Builder and automated actions, you can assign prospects you own to the SDR agent manually.
- **[Assign Prospects to an Engagement Agent with Automated Actions](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_auto_actions.htm&release=264.0.0&type=5)**  
    Sales users can assign prospects to an Engagement agent with automated actions. Sales reps can create automated actions for prospects that they own and managers can create actions for prospects that any of their team members own.
- **[Assign Prospects to an Engagement Agent with a Flow](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_auto_assign_w_flow.htm&release=264.0.0&type=5)**  
    Agentforce Engagement includes an invocable action called Assign Target to SDR. With invocable actions, you can perform complex tasks in Salesforce just by calling the action. To assign prospects to an Engagement agent automatically, you can create a flow that calls this invocable action.
- **[Review, Edit, and Approve Agent Emails](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_review_approve_email.htm&release=264.0.0&type=5)**  
    When an Engagement agent is set up with Review Before Send turned on, it puts each generated email into a queue for review by the prospect owner. Emails waiting for review appear in the Activity Timeline on prospect records and in the Engagement Control Center. Agent managers (users with the Configure Engagement App permission) can also approve emails queued for review.
- **[Edit, Reschedule, or Cancel an Engagement Agent Email](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_interrupt_outreach.htm&release=264.0.0&type=5)**  
    To stop an Engagement agent from engaging with a specific prospect that you own, go to the Activity Timeline on the prospect record. Then choose Cancel Agent Outreach next to the next scheduled Engagement agent email.
- **[Troubleshoot Agentforce Engagement Email](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_email_troubleshooting.htm&release=264.0.0&type=5)**  
    When an Engagement agent generates and schedules emails, errors can occur under certain conditions. When an error occurs, the agent cancels all outreach to the prospect and an error appears in the prospect’s Activity Timeline.
- **[Reconnect an Engagement Agent Email Account](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_reconnect_email.htm&release=264.0.0&type=5)**  
    Resolve sales agent email connection errors by disconnecting and reconnecting the agent’s email account in Agentforce Builder.