---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99265cc36c3c47a730e00caccdde02dc8ba7962050dc5b3cb14223a19166a946
title: View Your Consumption Overages in Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_convert_token_overages_into_revenue_by_using_consumption_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_convert_token_overages_into_revenue_by_using_consumption_agent.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4803b52c972950b2566a999c770ad1c57aba77fcca4b77e68ae144e512a3bf1d
description: Eliminate the manual effort involved in identifying token overages. Agentforce identifies token overage at the account level and help in creating quotes with appropriate token packs, which enables sales teams to upsell token packs easily.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# View Your Consumption Overages in Tokens

Eliminate the manual effort involved in identifying token overages. Agentforce identifies token overage at the account level and help in creating quotes with appropriate token packs, which enables sales teams to upsell token packs easily.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license, the Revenue Cloud Billing license, and the Agentforce Employee Agent add-on license.

**How:** From Setup, turn on Einstein generative AI and then turn on Agentforce.

To enable this feature, add the Consumption Management topic to your agent, and then turn on Rate Management and Usage Management.

To retrieve consumption details for a token resource, go to Agentforce Revenue Management and open an account. Click the Agentforce icon and enter your request in the chat. If needed, Agentforce asks for clarification and then provides‌ token details. You can then use the consumption details to generate a quote for review and revision.

#### See Also

- [_Salesforce Help_: Agent Topic: Consumption Management](https://help.salesforce.com/s/articleView?id=ind.rev_agent_usage_topic_consumption_management.htm&language=en_US)