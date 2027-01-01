---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e8821004415fc71461d79cace8295a48eef1597bef4a845102f3cd02ab678df
title: Log Conversations in Bot Event Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_log_conversations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_log_conversations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb6e5f815508a5585d52ad71f1173bd574b0906ee53435d5b6a3d61fb79612e5
description: Use the Log Conversations setting to store conversation data from the Chat Transcript and Messaging Session objects in event logs. Then dig into bot sessions to troubleshoot your bot.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Log Conversations in Bot Event Logs

Use the Log Conversations setting to store conversation data from the Chat Transcript and Messaging Session objects in event logs. Then dig into bot sessions to troubleshoot your bot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12616e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12616e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12616e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

Bot event logs allow you to review all bot conversation activity in one place. View the event logs for a bot in the Performance area of the Bot Builder. When the Log Conversations setting is enabled, you can click any Session ID to drill down and view customer input alongside bot messages and events. When the Log Conversations setting is disabled, Message, Input, and Output values are replaced with `[logSensitiveData not allowed]`.

When you create a bot, the Log Conversations setting is disabled by default. You can edit the Log Conversations setting for a bot on the Bot Overview page.

1. From the Bot Builder menu, select **Overview**.
2. In the Settings section, to edit the Log Conversations panel, click ![The Edit button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/pencil.png).
3. Select or deselect **Store Einstein Bots conversation data**.
4. To save your changes, click ![Save icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_save_checkmark.png).
    
    ![The log conversations setting on the Overview page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_log_conversations_setting.png)

The Log Conversations setting applies to Einstein Bot event logs only. Conversation data from Chat and Messaging sessions is stored based on the default settings for each channel your bot is connected to.

#### See Also

- [Troubleshoot Your Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_events_log.htm&release=264.0.0&type=5 "Bots are an integrated product—they include Bot features, input from Chat and Messaging channels, and they work together with Apex and Flows. A great way to get started is to learn how to use the Event Logs to troubleshoot.")