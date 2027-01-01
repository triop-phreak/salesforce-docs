---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7101fe3a32ca0d49ceb4739a4a38aebc6d4f7d4e4b3139a5003ed07e78d4ea8e
title: See More Detailed and Actionable Insights on Lead Nurturing Agent Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_agents_sdr_control_ctr_enhance.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sdr_control_ctr_enhance.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70ca3d9501b5a8b4efc74b116c9a31822469eea3c6bdf5a108c4dc4ac6336721
description: In the redesigned Agent Control Center, sales managers can see more detail about the overall health, performance, and activity of their team's prospects and ensure they are progressing smoothly through your funnel. Track your Lead Nurturing agents’ prospect outreach and monitor how many leads, contact, or person accounts are assigned to the agent, how many have been emailed, replied, booked a meeting, and more.
products:
  - Cross Cloud
release: "262"
---
# See More Detailed and Actionable Insights on Lead Nurturing Agent Activity

In the redesigned Agent Control Center, sales managers can see more detail about the overall health, performance, and activity of their team's prospects and ensure they are progressing smoothly through your funnel. Track your Lead Nurturing agents’ prospect outreach and monitor how many leads, contact, or person accounts are assigned to the agent, how many have been emailed, replied, booked a meeting, and more.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Sales Cloud and the Agentforce Lead Nurturing add-on. Setup for agents is available on the desktop site.

**How:** To navigate to the Agent Control Center, go to the Sales app and click the **Agentforce SDR** tab.

The Control Center includes tabs for the four main agent metrics. To see more detailed information about agent activity and success, click a tab.

Records Assigned

The total number of records currently assigned to an agent. This number includes the totals for Active Outreach, Completed Outreach, and Incomplete Outreach.

Active Outreach

The number of records currently being engaged by an agent.

- Pending Outreach - The number of records currently scheduled to receive the initial outreach email. These emails are queued but not yet sent.
- In Progress - The number of records that have been sent at least one email.
- Needs Review - The number of records with agent emails waiting for review by the prospect record owner or their manager. These emails can be edited, approved, or canceled from the list view. This number appears only when **Require Manual Approval** is turned on in the agent setings. If **Send as Seller** is also turned on for the agent, only the record owner can approve emails sent on their behalf.

Completed Outreach

The number of records an agent has finished engaging.

- Replied - The number of records that have replied to an agent email. This number doesn’t include records in other categories, such as Meeting Booked or Opted Out.
- Meeting Booked - The number of records that have booked a meeting through the agent outreach.
- Total Qualified - The number of records that have been rated “hot” by the agent. This number appears only when Qualification is turned on in the agent setup.
- Opted Out - The number of records that opted out of email.
- No Response - The number of records that never replied to the agent’s emails.
- Canceled - The number of records manually canceled by a Salesforce user. Canceling agent outreach immediately stops emails from being sent to the prospect.

Incomplete Outreach

The number of records encountered errors during outreach.

- Errors - The number of records that encountered errors during an outreach attempt.
- Eligible for Retry - The number of records with errors that can be tried again. These errors can be caused by agent configuration or user permission issues. You can resolve those issues and retry the outreach. To retry an agent outreach, select a prospect from the list and choose **Retry Agent Outreach** from the row-level action menu.

Click a sub-metric within the tab to see only the records for that sub-metric.

![The enhanced Agentforce Control Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/sales_agents_ctrl_ctr.png)

Sales managers can filter results by time period, agent, object, and record owner. You can also choose which columns to display in the list views. For records with outreach errors, you can retry the outreach and resolve errors more easily.

If your agent has Require Manual Approval turned on, the Active Outreach tab shows the number of pending emails awaiting review. Sales managers or reps can click to review or approve emails directly from the Control Center.

![Review pending agent emails in the Control Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/sales_agents_ctrl_ctr_rbs.png)

Each list view in the Control Center can display a maximum of 2000 records. Downloading more data could compromise Control Center performance.