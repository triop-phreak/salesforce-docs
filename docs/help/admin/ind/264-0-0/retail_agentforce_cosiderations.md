---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0219428f3a1d91ca1d905e8e55bff66b0003235e550945ee4ae68981f7b552f8
title: Considerations and Limitations for Agentforce in Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_cosiderations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_cosiderations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e098cb519cf141b99f35d75ca9315ef980cf00a8e9d46b1277570c2fbcc29d3
description: To use Agentforce in Retail Execution, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Consumer Goods
release: "264"
---
# Considerations and Limitations for Agentforce in Retail Execution

To use Agentforce in Retail Execution, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Language and Locale Support

Agentforce for customer service in Retail Execution supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Billing Considerations for Agentforce

Usage of Agentforce features can impact credit consumption against these credit types.

- [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5&language=en_US)
- [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)

Agentforce Employee agents use generative AI in prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

## Considerations for Agentforce on Consumer Goods Cloud Mobile App

Agentforce requires a physical mobile device and online mode, supports only the Employee Agent type, and needs manual data sync. Also, it doesn’t support localization, dynamic language switching, or animated profile pictures, and typos can lead to incorrect responses.

- Agentforce works when you use the Consumer Goods Cloud mobile app on a physical mobile device. Agentforce doesn't work in the Modeler simulator app.
- Predefined prompts appear in the agent panel for integrated agents.
- Online mode required: Agentforce in Consumer Goods Cloud mobile app only works when the mobile device is in online mode. The Agentforce icon is disabled when the mobile device is offline.
- Token management: If you get an invalid or expired token notification, log in again to resume your work.
- Supported agent type: Consumer Goods Cloud mobile app only supports the Agentforce Employee Agent type.
- Connected App required: Agentforce in Consumer Goods Cloud mobile app works only with the default connected app `Consumer Goods Cloud Offline Mobile App`.
- Data sync: Records created by your agent in the Consumer Goods Cloud desktop app or Salesforce aren’t automatically available on the mobile app. Sync the data manually to the CG mobile app.
- Localization: Localizing the Agentforce page in the mobile app isn’t supported.
- Language Settings: Dynamic switching is not supported. If you must add support for a new language, request the Agentforce team to create it as a new feature.
- Typos can lead to no response or an incorrect response.
- If a user changes their profile picture, they must log out and log back in to see the new image in the chat window. Optionally, clear the app's storage.
- Animations don’t play. If a user has an animated profile picture (GIF), it appears as a still image in the chat box.
- Agentforce sidebar is a collapsible panel in your Consumer Goods Cloud mobile app in tablets. It minimizes automatically when you use the main app, open dialogs, or type with the keyboard. Review these key considerations before by using Agentforce in the sidebar:
    - Agentforce can update the context as you move between records such as Accounts, Visits, or Orders based on the [`setAgentforceContext`](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_setagentcontextasync.htm&language=en_US) API configuration.
    - Your chat history stays with you, even when you switch pages or collapse the sidebar. Agentforce stores a limited amount of context or chat history per session. If you use more than 20 prompts, you may see an error. To resolve this error or prevent memory strain during long sessions, clear your chat history or restart the mobile app.
    - You can copy an entire response directly from the Agentforce chat responses.

## More Considerations

See the Large Language Model Support, Einstein Trust Layer Service Support, and Other Considerations sections in the [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US) topic.