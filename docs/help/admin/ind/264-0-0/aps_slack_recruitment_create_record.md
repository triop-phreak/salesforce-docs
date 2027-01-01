---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a23e76675f4686cf3d4e92f4bee616570e5fa6d8ccb3df1876a60ecfdede261d
title: Create a Recruitment Requisition Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_slack_recruitment_create_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_create_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b4e3130d862d3a4b235398c90088f21c2abde622a4129c9402c657ab92bb554
description: Create a recruitment requisition record to trigger the automated Slack channel creation flow for your hiring team.
products:
  - Public Sector
release: "264"
---
# Create a Recruitment Requisition Record

Create a recruitment requisition record to trigger the automated Slack channel creation flow for your hiring team.

Before you begin, complete the steps in [Recruitment Slack Collaboration Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_prerequisites.htm&release=264.0.0&type=5 "Set up the required connections, permissions, and Slack channel configurations before your team can collaborate on recruitment in Slack.").

1. From App Launcher, enter Talent Recruitment Management.
2. To the right of the Home tab on the Talent Recruitment Management page, click the Navigation Menu arrow (⌄), and select **Recruitment Requisitions**.
3. In the upper right corner of the Recruitment Requisition listview page, select **New**.
4. Complete the required fields, and **Save**.
    
    The Create Recruitment Requisition Slack Channel flow runs based on the Approval Status field. By default, the flow runs when Approval Status changes to Draft.
5. Open Slack and locate the new channel created by the flow.
    
    The channel name matches the associated recruitment requisition record name, and can be customized.

The auto-created Slack channel has the recruitment requisition record details, which you can view and edit from Slack. When you view the record from your Salesforce org, the Slack conversation for that record is visible from your org.