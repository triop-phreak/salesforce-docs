---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7c90db26f32396efc5928773a7166d76b91dc79775c676bfcc9a75c1b2b3f6
title: View Customer Records in the Salesforce Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_view_customer_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_view_customer_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f8a467cb405865e0fd7057688d6f1ab2994335b53f79fd3c377f6717d3d225
description: Salesforce automatically creates some records when a chat ends. These records store information about chat customers and their interactions with agents. View these records in the console in Salesforce Classic.
products:
  - Service Cloud
release: "264"
---
# View Customer Records in the Salesforce Console

Salesforce automatically creates some records when a chat ends. These records store information about chat customers and their interactions with agents. View these records in the console in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8852e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8852e56 ">To view customer records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8852e56 ">Read on the record type</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8852e56 ">For agents to use Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8852e56 ">API Enabled administrative permission</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

These records are mostly used internally to provide an audit trail about your customers and their chats with agents. However, you can access these records yourself if you ever need them.

To access customer records in the Salesforce console, select the type of record you want to view from the Salesforce console navigation list. A list of those records will appear in the main window.

There are a few different types of records you can view in the Salesforce console. Read on to learn more about them.

- **[Chat Session Records](https://help.salesforce.com/s/articleView?id=service.live_agent_session_records.htm&release=264.0.0&type=5)**  
    Every time your agents log in to Chat, a Chat session record is automatically created. These session records store information about your agents’ and customers’ interactions online, such as how many chat requests were processed, how long agents spent online, or how long agents were actively engaged in chats with customers.
- **[Chat Visitor Records](https://help.salesforce.com/s/articleView?id=service.live_agent_visitor_records.htm&release=264.0.0&type=5)**  
    Every time an agent chats with a customer, Salesforce automatically creates a visitor record that identifies the customer’s computer.
- **[Chat Transcripts](https://help.salesforce.com/s/articleView?id=service.live_agent_chat_transcripts.htm&release=264.0.0&type=5)**  
    A chat transcript is a record of a chat between a customer and an agent. Salesforce automatically creates a transcript for each chat session.