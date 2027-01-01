---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30be6df67b816564dc125641cb856735fc2889091fb51d9fe432af55ad9648a2
title: Simulate Process Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_optimization_agent_simulate.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_simulate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55442f20925425719fdfc928015cbb3ff0431f72fe16633dab74d8acb5173bea
description: Describe a process change in plain language, and the process optimization agent runs a predictive simulation to show the results.
products:
  - Data 360
release: "264"
---
# Simulate Process Changes

Describe a process change in plain language, and the process optimization agent runs a predictive simulation to show the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6321e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6321e55 ">To simulate process changes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6321e55 "><span>Apromore</span> Analyst OR <span>Apromore</span> Viewer permission set (with <strong class="uicontrol">Use Agentforce</strong> enabled)</td>

          </tr>
        </tbody>
      </table>

1. In Process discoverer, click the **Agentforce** icon.
    
    The chat panel opens.
2. Describe the process change in plain language.
    
    For example, ask to fully automate an activity, automate an activity by 60%, or add full-time equivalents (FTEs) to a role. The agent runs the simulation and returns the result in tables.
3. **Optional:** To compare the scenario against a calibrated model, click the **Add baseline model** icon, select your reference model, and click **Select**.
    
    The attached model appears in the chat window. The agent uses its simulation results as the baseline and tags them **Before**.
4. **Optional:** To swap the baseline, click the **Add baseline model** icon again and attach a different model. To remove the attachment, click the **Remove** icon.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note To combine or compare multiple scenarios, ask about more than one change in a single query. You can also compare two scenarios directly. The agent runs both simulations and compares the results.