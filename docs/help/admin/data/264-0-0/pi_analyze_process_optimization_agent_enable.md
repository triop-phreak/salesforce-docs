---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c41f1d044ecea775425b5a443e1b92b163634acfe5fb036ad81f6a8f61168402
title: Enable Process Optimization Agent for Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_optimization_agent_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9167ec61e38a9e23c8f23e7c807fc743677f773385decd46beaedc80c6335c6
description: The process optimization agent is off by default. Turn it on at the org level and the user level before your users can access it.
products:
  - Data 360
release: "264"
---
# Enable Process Optimization Agent for Users

The process optimization agent is off by default. Turn it on at the org level and the user level before your users can access it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18300e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18300e55 ">To enable the agent for users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18300e55 ">
              <ul>
                <li><span>Apromore</span> Administrator </li>

                <li>Data Cloud Architect permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, enable Einstein Generative AI in your org. See [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_enable_einstein_generative_ai.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note The standard Apromore Analyst and Apromore Viewer permission sets ship with the **Use Agentforce** permission disabled, and you can't edit them. To give your users access, you must create a new permission set and assign it.

Depending on how your users are managed, grant access using either Salesforce Setup or Apromore.

Choose your access method. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th style="vertical-align:bottom;text-align:left;" id="d18300e121-option">Method</th>

          <th style="vertical-align:bottom;text-align:left;" id="d18300e121-desc">Steps</th>
        </tr></thead>
        <tbody><tr class="">
          <th style="vertical-align:top;" headers="d18300e121-option" id="d18300e134">Grant access through Salesforce Setup</th>

          <td style="vertical-align:top;" headers="d18300e121-desc d18300e134">
            <ol>
              <li>As a Salesforce admin, create a new permission set based on the <span>Apromore</span> Analyst
                or <span>Apromore</span> Viewer license.</li>

              <li>Edit the new permission set and enable <strong class="uicontrol">Use Agentforce</strong>.</li>

              <li>Assign the permission set to the user.</li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <th style="vertical-align:top;" headers="d18300e121-option" id="d18300e164">Grant access through <span>Apromore</span></th>

          <td style="vertical-align:top;" headers="d18300e121-desc d18300e164">
            <ol>
              <li>As an <span>Apromore</span> administrator, go to <strong class="uicontrol">Roles and
                  Licenses</strong>.</li>

              <li>Edit an existing role or add a new role, and enable the <strong class="uicontrol">Use genAI
                  copilot</strong> permission.</li>

              <li>Assign the corresponding role to the user.</li>

            </ol>
          </td>

        </tr>
      </tbody></table>