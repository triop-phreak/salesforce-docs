---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98ae05d8fb05f51030348014b2b4651c23d2258f721c161a6f1463159e3c2880
title: Set Up the Swarm Conversations Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/service_swarm_slack_set_up_slack_conversations.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.service_swarm_slack_set_up_slack_conversations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2832ea585549cf7b5e23d24af86d717f65e28f33492d0d1a06761b1a33b9dc1b
description: To see Slack conversations linked to a swarm from a record in Lightning Experience, add the Swarm Conversations component to your record page layouts.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Up the Swarm Conversations Component

To see Slack conversations linked to a swarm from a record in Lightning Experience, add the Swarm Conversations component to your record page layouts.

You can add the Swarm Conversations component only to object page layouts that support Swarming, such as Cases or Customer Service Incident Management objects. Before adding the component, complete the Salesforce and Service Cloud for Slack setup.

1. From Setup, in the Quick Find box, enter Lightning App Builder.
2. Select the page layout you want to add your quick action to and click **Edit**.
3. From the Components tab, add the Swarm Conversations component to the page layout.
    
    ![Swarm Conversations component highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/swarm_conversations_component_app_builder.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_tip.png)
    
    Tip For easy viewing, create a tab and add the Swarm Conversations component to it.
4. Save your changes.

After the Swarm Conversations component is added to the page layout, users can view the channel’s conversation and send and receive new messages from Lightning Experience.

- **[Considerations for the Swarm Conversations Component](https://help.salesforce.com/s/articleView?id=slack.swarm_slack_conversations_limitations.htm&release=264.0.0&type=5)**  
    Before you use the Swarm Conversations component, make sure you understand its limitations.