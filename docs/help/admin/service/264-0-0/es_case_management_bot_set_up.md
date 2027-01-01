---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0856b3c9819d53029d6926d6ec72a743193bf7deae87be47b12a682dc493655a
title: Set Up Case Management Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_case_management_bot_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_case_management_bot_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc3de85ad62f317781f3c50bb837eae5a7e6a5621ba6e2ebaa60c3ad601c360
description: Configure Embedded Messaging with a case management bot. With the bot, your employees can create cases and find case statuses rapidly.
products:
  - Service Cloud
release: "264"
---
# Set Up Case Management Bot

Configure Embedded Messaging with a case management bot. With the bot, your employees can create cases and find case statuses rapidly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139445e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139445e55 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139445e55 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Use these case management bot templates to create a case management bot and integrate it with Embedded Messaging: Industry Case Management Bot and Case Management Lite Bot.

There’s only one difference between the two bot templates: the bot created from the Industry Case Management Bot template generates an engagement topic record automatically. See [Get Started with the Case Management Enhanced Bot Templates](https://help.salesforce.com/s/articleView?id=ind.case_management_bot_template.htm&type=5&language=en_US).

Return to the Omni-Channel flow that you created when you prepared a Salesforce org, and associate it with a case management bot.

1. From Setup, in the Quick Find box, enter **Flows**, and select **Flows**.
2. Find and select your previous Omni-Channel flow from the list.
3. Edit the Route Work element, and select a case management bot from the Route To dropdown list.
4. Activate the flow.
    
    With this flow, an employee can chat with a bot to create and track cases and also chat with a support rep for further support.