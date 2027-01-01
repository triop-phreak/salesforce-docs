---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5b975017e1e2e5c700bfe60f962e7bc5d2fb6290276030dee6ddfaa94c4e29
title: Create a Knowledge Draft in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/service_swarm_slack_create_knowledge_draft.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.service_swarm_slack_create_knowledge_draft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dba41b4fc1b3834b53c0e283acda12a01e7bbd463c0f23bfc134ee615648cbd2
description: To capture important team knowledge when a swarm is resolved in Slack, create a knowledge article draft from a Slack message.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Create a Knowledge Draft in Slack

To capture important team knowledge when a swarm is resolved in Slack, create a knowledge article draft from a Slack message.

To create knowledge articles from Slack messages, complete the [Servie Cloud for Slack app and Swarming setup](https://help.salesforce.com/s/articleView?id=service.set_up_swarming.htm&type=5&language=en_US) and make sure you have Knowledge creation permissions in Salesforce.

1. From a message in Slack, select **More actions**, and then **Create Knowledge Draft**.
2. If applicable, select a knowledge article type. This determines which Knowledge fields you can map your Slack content to.
3. Map the selected content to a field on the knowledge article record. You can edit the content or add more information in a later step.
    
    ![New Knowledge Draft modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/swarm_slack_attach_kb_draft.png)
4. Optionally, map the Slack metadata, such as the message author or time the message was sent, to a Knowledge field. Click **Next**.
5. Optionally, attach the knowledge article draft to a record in Salesforce, such as the swarm’s parent case record.
6. Complete the required Knowledge fields, edit the mapped content, and then save your changes.

After you create a knowledge article draft from Slack, the draft is saved to Salesforce where you can make updates, add formatting and images, and publish it.