---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b023dc03c6db7b05dd6b1e8e2dcfebbfe910eee388da8494d82886ac2d220c1
title: Recruitment Slack Collaboration Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_slack_recruitment_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_slack_recruitment_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f13e80293e5fc18d7fd1858aaec8d2206012b81f566db12801cc8fa8dd9880ab
description: Set up the required connections, permissions, and Slack channel configurations before your team can collaborate on recruitment in Slack.
products:
  - Public Sector
release: "264"
---
# Recruitment Slack Collaboration Prerequisites

Set up the required connections, permissions, and Slack channel configurations before your team can collaborate on recruitment in Slack.

- If you haven’t already [connected Slack and Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_connections.htm&type=5&language=en_US), do that first.
- Complete the [Talent Recruitment Management prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_prerequisites.htm&type=5&language=en_US).
- Assign the user permissions outlined in [Manage Users for Talent Recruitment Management](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_user_management.htm&type=5&language=en_US).
- [Set up Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_set_up_cds.htm&type=5&language=en_US).
- Enable Slack Channels for Records on the [Recruitment Requisition object](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US). Complete steps 2 and 3.

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. Select **Slack Integration User**.
3. Select **System Permissions**, and then click **Edit**.
4. Select **Manage Recruiting and Hiring**.
5. Click **Save**.

Three flows are visible in Setup after you enable Slack Channels for records on the [Recruitment Requisition object](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US). To view these flows, enter Flows in the Quick Find box. The Slack Recruitment flows are:

- Create Recruitment Requisition Slack Channel
- Add Participants to Recruitment Requisition Slack Channel
- Add User Collection to Recruitment Requisition Slack Channel