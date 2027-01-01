---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98c455f6aaa829a27267e2b4af9fccbcfbd6bd0ac5f9bd82bf972b88eadc4649
title: Setup Home with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83b3d34045265a7101e6be4cc0fa85e9ae91b4f2c9d66cc7a68d15832fc72bbf
description: In Winter ’26, Setup Home was redesigned to provide a more efficient experience, and enhanced with dedicated tiles from Salesforce Go and more. Agentforce takes that new Home page and gives it an AI upgrade, adding a prompt bar where you can ask questions or enter a prompt to start working with the agent.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Setup Home with Agentforce

In Winter ’26, Setup Home was redesigned to provide a more efficient experience, and enhanced with dedicated tiles from Salesforce Go and more. Agentforce takes that new Home page and gives it an AI upgrade, adding a prompt bar where you can ask questions or enter a prompt to start working with the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

To start a conversation with the Setup Agent with an example prompt, use the [Prompt Library](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_prompt_library.htm&release=264.0.0&type=5 "Use ready-made prompts to quickly start a conversation with the Setup agent. You can explore example prompts organized by category, such as user access, flows, and org health, to learn more about Setup with Agentforce capabilities.") next to the prompt bar.

Setup Home also includes an overview of your Salesforce org health and usage metrics so you can identify issues and potential improvements without navigating to many Setup pages. This section gives you access in one central location to essential information such as a security health score, license usage, data and file storage, and org optimization recommendations.

![Setup Home with Agentforce enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/setup_agentforce_home.png)

The categorized recommendations on Setup Home and conversation recommendations in the Agentforce panel are personalized based on your activity, helping you quickly get started on common tasks with fewer clicks. Setup with Agentforce generates these recommendations from signals in user utterances. These recommendations can reflect personalization factors such as Setup Audit Trail activity, a user’s most recently used (MRU) data, and how often they open Setup pages. To get more personalized recommendations based on your activity in Setup, enable [Enhanced Conversation Recommendations](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_personalization.htm&release=264.0.0&type=5 "By default, Setup with Agentforce conversation recommendations are personalized using your Setup Audit Trail and your Setup agent conversations. To improve your recommendations in searches and agent conversations, turn on Enhanced Conversation Recommendations. This feature collects your page views, CRUDs (create, read, update, and delete actions), and other runtime data, and then exports your insight to Data 360 and the personalization layer to improve Setup agent recommendations.").

![Setup Home with categorized recommendations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/setup_agentforce_home_catrec.png)

The Agentforce-enabled Setup Home page isn't available in Setup apps that have their own customized home page, such as Data 360 and Service Cloud.

#### See Also

- [Salesforce Release Notes: _Complete Tasks More Efficiently with the New Setup Home Page_](https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_general_setup_home.htm&release=258&type=5&language=en_US)