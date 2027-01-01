---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec6b06a075cfbc22b279e5c3f1c881b3daf2cebe54dd81512b4878e78c4e416
title: Activate Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_activate_agent_topics_and_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_activate_agent_topics_and_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a31565bc93d07b757bb4f678195c82f8608add57b78829723209e976270dd34
description: In API Catalog, you can activate agent actions for APIs. If you activate invocable actions for an API that has annotations for agent actions, the associated agent actions also activate.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Activate Agent Actions

In API Catalog, you can activate agent actions for APIs. If you activate invocable actions for an API that has annotations for agent actions, the associated agent actions also activate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189364e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189364e66 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189364e66 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189364e66 ">To activate agent actions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189364e66 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

API developers add annotations to API operations to define agent actions through their Integrated Development Environments (IDEs). Use features in Anypoint Code Builder for MuleSoft APIs and Salesforce Code Builder for Apex APIs to run API governance rules against the API. Applying rules makes sure that the API specs meet security, documentation, and other requirements and standards defined for autonomous API operations.

API permissions and policies and user permission sets control the access and options users have when they design, administer, and use the APIs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important

If APIs have agent or subagent annotations, to be eligible to sync into API Catalog, the APIs have a tag of `sf-api-topic` and meet other sync criteria.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. View the Agent Action column to see which APIs aren’t activated.
3. Select an API to activate actions for, and then select the API version.
4. View the available methods and their operations.
5. Click **Activate Actions**.
6. Select operations to activate as actions, and create connections for them if prompted to do so.
    
    The invocable actions and their associated agent actions are activated.

See [Design and Implement Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US).

#### See Also

- [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom_create_scratch.htm&language=en_US)
- [_Agentforce Developer Guide_: Build Custom Agent Actions using Apex REST](https://developer.salesforce.com/docs/einstein/genai/guide/agent-apex.html)
- [_MuleSoft Documentation_: Enabling an API Project for Topics and Agent Actions](https://docs.mulesoft.com/anypoint-code-builder/ai-enabling-api-project-topic-center)