---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36d46f22797489daf5b2514185c47f5a4d6f76260a0c8d2e44b185d17e576188
title: Enable Slack Notifications for Order Management Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_enable_slack_notifications_for_insights_and_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_enable_slack_notifications_for_insights_and_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b23cf4b6efc179abbf264439051156e2b78058433b00b892e8b0926f6df1bec5
description: Act on insights and recommendations directly from Slack. The Salesforce Order Management app delivers at-risk location notifications to your designated Slack channel.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Enable Slack Notifications for Order Management Analytics

Act on insights and recommendations directly from Slack. The Salesforce Order Management app delivers at-risk location notifications to your designated Slack channel.

1. Set up a Slack channel.
    
    1. In Slack, create a channel to receive the notifications. See [Create Slack Channel](https://slack.com/intl/en-in/help/articles/201402297-Create-a-channel).
    
    1. Add the Salesforce app to the Slack channel. See [Connect Salesforce and Slack](https://slack.com/intl/en-in/help/articles/30754346665747-Connect-Salesforce-and-Slack).
2. In Salesforce, enable Slack notifications.
    
    1. From **Setup**, in the Quick Find box, enter **Feature Settings** and select **Order Management**.
    
    1. Select **Setup** and enter your **Slack Channel ID**.
        
        ![Enable Slack Notifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_insights_slack_integration.png)