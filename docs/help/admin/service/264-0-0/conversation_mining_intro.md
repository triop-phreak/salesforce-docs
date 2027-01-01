---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be18da4a412d442ba7f5e9635cf29652dabe22def1141d1b21cbfc51dde9612
title: Identify Contact Reasons with Einstein Conversation Mining
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_mining_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_mining_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9334a34fdad23256695ed96c84768df9b3e0e579ff9d42fd800515c66ad0906
description: Einstein Conversation Mining uses advanced AI to discover insights from your conversational data. Use these insights to build new capabilities for your bot, update business processes to streamline common case reasons, and write knowledge articles.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Identify Contact Reasons with Einstein Conversation Mining

Einstein Conversation Mining uses advanced AI to discover insights from your conversational data. Use these insights to build new capabilities for your bot, update business processes to streamline common case reasons, and write knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## How Einstein Conversation Mining Works

Customers reach out to a contact center for a reason, whether to change an appointment, cancel a subscription, or get technical support. Einstein reviews conversation data and extracts the contact reason. Similar to a field that’s used to categorize a case, a contact reason can be specific, such as “fix the camera on my phone,” or general, such as “repairs.” The specific piece of customer dialog from the conversation used to identify the contact reason is known as an excerpt.

Across thousands of records, Einstein Conversation Mining reports show you your data grouped into these contact reasons. The reports also calculate key characteristics for each contact reason: the average conversation frequency and the average number of conversation turns to completion. Contact reasons with high frequency and low turns are the best opportunities for automation. Einstein Conversation Mining uses these metrics to prioritize contact reasons that are meaningful and actionable, giving you the contact reasons that give the best return on your time.

Conversation turns refer to the number of times a conversation moves back and forth between a customer and a service rep. Here’s an example of a multiturn conversation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:40%"> <col style="width:60%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Turn 1: Service rep</td><td class="slds-cell-wrap" style="vertical-align:top;">I can book a new appointment for you. Are you free next Tuesday, May 25, at 3 PM?</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Turn 2: Customer</td><td class="slds-cell-wrap" style="vertical-align:top;">No, do you have anything else later that day?</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Turn 3: Service rep</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes, 4:30 is also available. Would that work?</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Turn 4: Customer</td><td class="slds-cell-wrap" style="vertical-align:top;">Sure!</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Turn 5: Service rep</td><td class="slds-cell-wrap" style="vertical-align:top;">OK, you’re confirmed for May 25 at 4:30 PM.</td></tr></tbody></table>

## How to Use Einstein Conversation Mining

Create a mining report with Einstein Conversation Mining. Your report can filter conversations based on date or on any field in the channel record. We recommend that you build multiple reports based on different parameters to see the results change, such as by product line, customer type, or location.

After the report is built, view the report and act on the results. In Einstein Conversation Mining, send excerpts to a bot intent. After they’re converted, excerpts become utterances tied to an intent. If you’re in Einstein Bot Builder, access Einstein Conversation Mining reports to build bots or add dialogs to bots.

Rights of ALBERT EINSTEIN are used with permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.

- **[Enable Einstein Conversation Mining](https://help.salesforce.com/s/articleView?id=service.conversation_mining_setup.htm&release=264.0.0&type=5)**  
    Enable Einstein Conversation Mining in minutes.
- **[Build an Einstein Conversation Mining Report](https://help.salesforce.com/s/articleView?id=service.conversation_mining_report.htm&release=264.0.0&type=5)**  
    Create Conversation Mining reports based on specific dates or fields on your channel record.
- **[Einstein Conversation Mining Report Results](https://help.salesforce.com/s/articleView?id=service.conversation_mining_report_results.htm&release=264.0.0&type=5)**  
    Review your Conversation Mining report results and act on the top contact reasons by adding them to a bot.
- **[Guidelines and Limits for Einstein Conversation Mining](https://help.salesforce.com/s/articleView?id=service.conversation_mining_data_details.htm&release=264.0.0&type=5)**  
    Review the guidelines and limits for Einstein Conversation Mining.

#### See Also

- [_Trailhead_: Einstein Conversation Mining Report Creation](https://trailhead.salesforce.com/content/learn/modules/einstein-conversation-mining-report)
- [_Video_: Enhance Customer Service with Einstein Conversation Mining](https://salesforce.vidyard.com/watch/wD82y2pVSNiRNsrx1TBCpG)