---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72aaea68efed97b99ada7be3a2bed3c4092e2e088f7d7b69b9af0f95b7c4a117
title: "Step 5: Set up and Manage Slack and Metric Insight Summaries"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/en-us/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b22ed2ca44abae0f6a072fc2c5c7ef16921b0d784596ce0cd65a80084bd2cfbc
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Skip to main content](#main-content)

# Step 5: Set up and Manage Slack and Metric Insight Summaries

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

**Who does this step?** Tableau Next Admin, Salesforce Admin, Slack Admin or Slack Org Owner

**About this step:** While optional, connecting Slack and metric insight summaries lets users share links with previews of Tableau Next metrics in Slack.

## Enable Slack Integration for Tableau Next

**Why:** For sharing dashboards and metrics via Slack.

**Note:** Connecting Slack to Salesforce requires the Slack Org Owner or Admin to coordinate with the Salesforce Admin.

How to do it

1. [Connect Slack to Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. In Slack: Request a Salesforce connection in Slack
    2. In Salesforce: Approve the request in Salesforce
    3. In Slack: Activate the connection in Slack
2. In Tableau Next, click Administration, and then click Settings.
3. On the General page, confirm that Collaborate with Slack and Tableau Next is enabled.

Learn more: [Enable Slack Integration for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Enable Metric Insight Summaries

**Why:** Metric Insight Summaries give users insights about Tableau Next metrics that they follow.

How to do it

1. Enable Metric Insight Summaries
    
    1. In Tableau Next, click Administration, and then click Settings.
    2. On the General page, enable Metric Insight Summaries.
2. Assign the Follow Tableau Next Metrics user permission.
    
    1. From Setup, in the Quick Find box, enter Users, and then select Users.
    2. Select a user.
    3. Click Edit.
    4. Enable the Follow Tableau Next Metrics user permission.
    5. Click Save.

Learn more: [Enable Metric Insight Summaries](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## You’re done!

Congratulations! You've connected Tableau Next and Slack to let users see and share metrics and metric summaries in the flow of work.

_Continue to_ [Step 6: Connect, Transform, and Harmonize Data in Data Cloud](https://help.tableau.com/current/tableau-next/en-us/tableau_next_setup_guide_data_cloud.htm)

## Resources

- [Enable Metric Insight Summaries](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Enable Slack Integration for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Connect Slack to Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)