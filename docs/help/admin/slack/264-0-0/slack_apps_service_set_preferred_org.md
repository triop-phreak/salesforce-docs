---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89bb683bcbf2cf9d19ea3dfa82ab9f350ff0642c3516eb56c067f920304c2b78
title: Set a Preferred Salesforce Org for Salesforce Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_service_set_preferred_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_service_set_preferred_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b771e61dfe6b0c137382e23071ccdbe75cf2eeb93b5e8bd7c9d3a28cfd372053
description: To automatically use the same predefined Salesforce org to create and search for records using the Service Cloud for Slack app, set a preferred Salesforce org. When you interact with Salesforce data, such as creating a knowledge draft or sending a message to Salesforce, the preferred org is used and shown.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set a Preferred Salesforce Org for Salesforce Actions

To automatically use the same predefined Salesforce org to create and search for records using the Service Cloud for Slack app, set a preferred Salesforce org. When you interact with Salesforce data, such as creating a knowledge draft or sending a message to Salesforce, the preferred org is used and shown.

Preferred orgs use Multi-Org Management and the Salesforce for Slack app. The Salesforce for Slack and Service Cloud for Slack apps must be installed in the Slack workspace. You can connect orgs set up by a Salesforce admin for the Service Cloud for Slack app.

1. In Slack, from the Service Cloud for Slack app, go to the Home tab.
2. Under Manage Salesforce Orgs, click **Manage Orgs**.
3. Review the list of connected orgs and choose which org you’d like to select as preferred.
4. Select **Set as Preferred**.

After a preferred org is set, all Service Cloud for Slack actions that use Salesforce data point to the preferred org.