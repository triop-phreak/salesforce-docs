---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b66fe3381314637f3b67b20cab38433f79faac9bd6e44f66fa7017f23605e268
title: Chat Engagement in AgentExchange Marketplace Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-chat-engagement.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-chat-engagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1bae0d86ff315aee8166e9c271a2c18e91f84d0ba9d2eaa74c471b585d72f93
products:
  - AppExchange
---

# Chat Engagement in AgentExchange Marketplace Analytics

See how customers interact with your AgentExchange Chat experiences. For example, see how many conversations your sales reps hosted during the previous week.

**note:** AgentExchange Chat is required to view chat data in Marketplace Analytics. Learn about AgentExchange Chat in the [Salesforce Partner Community](https://partners.salesforce.com/s/education/general/AppExchange_Chat).

![The Chat Engagement visualization with a chart segment.](https://developer.salesforce.com/docs/media/chat_engagement.png)

To see exact values, hover over a chart segment (1).

**tip:** If the visualization doesn’t display data, first verify that AgentExchange Chat is enabled on your listing. Then, filter by different metrics, or change the time period.

## Definitions

Here’s how we define the metrics that appear in this visualization.

|Metric|Description|
|------|-----------|
|Chat Leads Created|Unique leads passed from AgentExchange Chat to your CRM implementation, such as Salesforce or Account Engagement. A single chat lead can be associated with multiple chat lead events. For example, if a customer chats with your reps several times across multiple listing visits, we record a lead event for each interaction. However, we pass only one chat lead to your CRM. This behavior prevents unwanted duplication of lead records in your CRM.|
|Chat Lead Event|Lead events on your listing from AgentExchange Chat activity, such as human or chatbot conversations.|
|Chatbot Conversation|Conversations between a customer and a chatbot experience that you configure.|
|Human Conversation|Real-time conversations between a customer and a rep at your company.|
|Meetings Booked|Meetings booked with a customer during a live chat or chatbot conversation.|

