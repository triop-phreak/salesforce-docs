---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 407090db05b0036f5a890e1c0eba9ec03e6743565fa8ddd0ffba4c601e1d9a14
title: Summarize Flows and Flow Elements with AI (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_summarize_flows_with_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_summarize_flows_with_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee49bd90818fbc3149fd7d4427ae27361a26c19c94b72b08abb43dcc36ee4c6f
description: Use AI to summarize an entire flow or a single element in plain language. Make a summary shorter, or add a flow summary to the flow description so anyone can understand how the flow works.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Summarize Flows and Flow Elements with AI (Beta)

Use AI to summarize an entire flow or a single element in plain language. Make a summary shorter, or add a flow summary to the flow description so anyone can understand how the flow works.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Foundations or Agentforce 1 editions. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d269158e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d269158e82 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d269158e82 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

To use AI to summarize flows, turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) and the Headless 360 MCP Server (Beta) in Setup.

AI creates two types of summaries:

- Short: The summary provides a brief description of what the flow does in one or two sentences and includes references to any flows referenced in Subflow elements.
- Long (Default): The summary describes all the flow steps and includes the input and output variables, the records that the flow changes, and the flows referenced in subflow elements.

## Summarize a Flow in Flow Builder

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click the flow that you want to summarize to open it.
3. If the Flow AI Agent panel isn't visible, click **Ask** in the Flow Builder button bar.
4. In the Flow AI Agent panel, click **Summarize this flow**, or ask AI to summarize the flow.
5. To get a shorter version of the summary, click **Make Shorter**.
6. To get a longer version again, click **Make Longer**.

## Add the Summary to a Flow Description

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click the flow that you want to summarize to open it.
3. In the Flow AI Agent panel, ask AI to summarize the flow, or click **Summarize this flow**.
4. To add the AI-generated summary to the flow description, click **Add to Description**.
    
    If the flow has an existing description, **Add to Description** replaces it with the summary.
    
    The flow's properties window opens.
5. Edit the label or description as needed.
    
    If you're saving the flow for the first time, you can also edit the API Name.
6. If you're saving the flow for the first time, click **Save**. Otherwise, click **Done**.

## Summarize a Flow Element

Get a plain-language summary of a single element. The summary can be up to 300 words.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click the flow that contains the element that you want to summarize to open it.
3. In the Flow AI Agent panel, ask AI to summarize the element. For example, enter Summarize the Get Open Cases element.
4. To get a shorter summary of up to 100 words, click **Make Shorter**.

## Summarize Flows in Subflow Elements

The main flow summary provides a concise overview of the flows referenced in subflow elements in the context of the main flow. To generate a detailed summary of each subflow referenced flow and add the summary to the subflow description, click the link to the subflow and summarize the subflow separately.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click the main flow that has the subflow elements to open it.
3. In the Flow AI Agent panel, ask to summarize the flow.
4. In the resulting summary, open each flow referenced in a subflow element, each in its own Flow Builder window.
5. For each referenced flow, click **Summarize this flow**.
6. To add the summary to the subflow referenced flow description, click **Add to Description**.
    
    The referenced flow's properties window opens.
7. Edit the description as needed, and then click **Save**.
8. Optionally, copy each subflow reference flow's summary and paste it into the main flow's description to add more details.