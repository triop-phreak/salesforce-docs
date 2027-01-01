---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc7bc82e9b7f2de0458dcb9849f93db6258c8a843db9393c03d345dd1e5f2dbc
title: Use Process Optimization Agent to Analyse an Event Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_optimization_agent_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b189792bf9ee9bb52c61767ebc9c5b08b7054a26592a0ef39d5f0673eb2eeb37
description: Open the chat panel in Process discoverer and ask the process optimization agent questions about your event log in plain language.
products:
  - Data 360
release: "264"
---
# Use Process Optimization Agent to Analyse an Event Log

Open the chat panel in Process discoverer and ask the process optimization agent questions about your event log in plain language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8809e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8809e55 ">To ask questions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8809e55 "><span>Apromore</span> Analyst OR <span>Apromore</span> Viewer permission set (with <strong class="uicontrol">Use Agentforce</strong> enabled)</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that the process optimization agent is enabled for your users. See [Enable Process Optimization Agent for Users](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_enable.htm&release=264.0.0&type=5 "The process optimization agent is off by default. Turn it on at the org level and the user level before your users can access it.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note The agent answers based on the event log as currently filtered in Process discoverer. The session covers the open log, any assets you add to the chat, and the conversation history of the current session. To narrow the scope of an answer, apply a case attribute or timeframe filter before you ask your question.

1. In Process discoverer, open your event log.
2. Click the **Agentforce** icon in the bottom-right corner of the screen.
    
    The chat panel opens.
3. Enter your question and press **Enter**.
4. Review the response.
    
    Where applicable, the agent highlights elements on the process map.