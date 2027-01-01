---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe82b2cc16435f643b5bbf81393dc42615d6233a411c5f4674e11e98a0d6f421
title: Create a Dialog from an Einstein Conversation Mining Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/conversation_mining_create_dialog.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.conversation_mining_create_dialog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f989a61027c788cfaf7eacb0153e174fc04b4968173a2f341469f7c5a647e5f
description: Create a bot dialog based on a contact reason directly from Einstein Conversation Mining.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create a Dialog from an Einstein Conversation Mining Report

Create a bot dialog based on a contact reason directly from Einstein Conversation Mining.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Select a report and click the summary name of a topic.
2. Select some excerpts, and then click **Create New Dialog**.
3. Select whether to create an intent or add to intent.
    1. If you select to create an intent, choose whether to create an intent set or add to an intent set. Then, select or add your intent set, and include details about your new intent.
    2. If you choose to add to an intent, select the intent set and intent.
4. Select the bot name and bot version, and give the bot dialog a name.
5. Click **Finish**.

Selecting to add a dialog to an active bot version creates an inactive version of the bot. After the dialog wizard is complete, go to the new inactive version to view your changes and activate the bot to test it.