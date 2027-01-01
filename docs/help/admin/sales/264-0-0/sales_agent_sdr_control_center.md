---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bda1d811b4578f6a4b1ebb5df07848a507cd0b3bc10cf780d3b7b38f35d0935
title: Track Engagement Agent Activity in Engagement Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_control_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_control_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5baf623ca1773cf81d4af2dbe7092281d0e444a6ee5032226392352e1eec8285
description: Track your Engagement agent’s prospect outreach and monitor success on the Engagement Monitoring page. See how many leads, contact, or person accounts are assigned to an agent, how many have been emailed, replied, booked a meeting, and more.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Track Engagement Agent Activity in Engagement Monitoring

Track your Engagement agent’s prospect outreach and monitor success on the Engagement Monitoring page. See how many leads, contact, or person accounts are assigned to an agent, how many have been emailed, replied, booked a meeting, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement add-on.</td></tr></tbody></table>

To navigate to the Engagement Monitoring page, go to the Sales app and click the **Engagement** tab.

The Engagement Monitoring page includes tabs for the four main agent metrics. To see more detailed information about agent activity and success, click a tab.

Records Assigned

The total number of records currently assigned to an agent. This number includes the totals for Active Outreach, Completed Outreach, and Incomplete Outreach.

Active Outreach

The number of records currently being engaged by an agent.

- Pending Outreach - The number of records currently scheduled to receive the initial outreach email. These emails are queued but not yet sent.
- In Progress - The number of records that have been sent at least one email.
- Needs Review - The number of records with agent emails waiting for review by the prospect record owner or their manager. These emails can be edited, approved, or canceled from the list view. This number appears only when **Require Manual Approval** is turned on in the agent settings. If **Send as Seller** is also turned on in the agent settings, only the record owner can approve emails sent on their behalf.

Completed Outreach

The number of records an agent has finished engaging.

- Replied - The number of records that have replied to an agent email. This number doesn’t include records in other categories, such as Meeting Booked or Opted Out.
- Meeting Booked - The number of records that have booked a meeting through the agent outreach.
- Total Qualified - The number of records that have been rated “hot” by the agent. This number appears only when Qualification is turned on in the agent setup.
- Opted Out - The number of records that opted out of email.
- No Response - The number of records that never replied to the agent’s emails.
- Canceled - The number of records manually canceled by a Salesforce user. Canceling agent outreach immediately stops emails from being sent to the prospect.

Incomplete Outreach

The number of records that encountered errors during outreach.

- Errors - The number of records that encountered errors during an outreach attempt.
- Eligible for Retry - The number of records with errors that can be tried again. These errors can be caused by agent configuration or user permission issues. You can resolve those issues and retry the outreach. To retry an agent outreach, select a prospect from the list and choose **Retry Agent Outreach** from the row-level action menu.

Click a sub-metric within the tab to see only the records for that sub-metric.

![The Engagement Monitoring page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/sales_agents/images/sales_agents_ctrl_ctr.png)

Sales managers can filter results by time period, agent, object, and record owner. You can also choose which columns to display in the list views.

If your agent has Require Manual Approval turned on, the Active Outreach tab shows the number of pending emails awaiting review. Sales managers or reps can click to review or approve emails directly from the Control Center.

![Review pending agent emails on the Engagement Monitoring page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/sales_agents/images/sales_agents_ctrl_ctr_rbs.png)

To retry an agent outreach, select a prospect from the list and choose **Retry Agent Outreach** from the row-level action menu.

To cancel an agent outreach, select prospects from the list and click **Cancel Outreach**.

Each list view in the Control Center can display a maximum of 2000 records. Downloading more data could compromise Control Center performance.