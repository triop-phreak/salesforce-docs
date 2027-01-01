---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cacee97a0a95fbef6e9ede9d244dbb15290bff2e620b5cc9ef25d5c0d8b5fa0
title: Lightning Pages in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_lightning_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_lightning_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17ea03e0f8a0892cc1382f95dc4ab70f218abcf28d5f5ece0fb4b7a2646bf7b
description: Agentforce can create a Lightning page based on the requirements you give it, such as object, page type, required components, and use case. The agent takes the specifications, analyzes them, and proposes the page structure, components, and fields that most closely match them.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Lightning Pages in Setup with Agentforce

Agentforce can create a Lightning page based on the requirements you give it, such as object, page type, required components, and use case. The agent takes the specifications, analyzes them, and proposes the page structure, components, and fields that most closely match them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64217e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to Lightning pages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64217e125">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64217e128">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64217e131">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e125 ">Get information on supported tasks for Lightning pages</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e128 ">
              <ul>
                <li>“What can you do related to Lightning pages?”</li>

                <li>“How can you help me with Lightning pages?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e125 ">Create a Lightning record page</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e128 ">
              <ul>
                <li>“Build a page for the Opportunity object that helps with forecasting. The page should
                  help our sales team provide more accurate forecasts by prominently displaying the close
                  date, probability, and a history of all related activities. This will help them stay on
                  top of their pipeline.”</li>

                <li>“Design a Contact page for Customer Success Managers: show role, buying center
                  influence score, last 3 meeting notes, open support cases, and a related Assets list. Add
                  a quick action to schedule a renewal meeting.”</li>

                <li>“Build a Case record page that helps us with quality control. It should show a summary
                  of the case, the resolution, and any related customer feedback. Also include a summary of
                  similar cases and their resolutions. This will help us find areas for improvement and
                  ensure a high level of service.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d64217e131 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Considerations for Lightning Pages in Agentforce

- Only Lightning record pages for [LWC-enabled objects](https://developer.salesforce.com/docs/platform/lwc/guide/reference-objects-lwc-record-home.html) can be created with Setup with Agentforce. Supported objects are Account, Asset, Campaign, Case, Contact, Contract, Lead, Opportunity, Order, Product2, Quote, and custom objects.
- You can create one Lightning record page per utterance.
- You can’t update or edit a Lightning page using Agentforce. If the agent's proposed page isn’t quite right, enter a new utterance to ask the agent to propose a new page based on your updated parameters. After the page is created, open it in the Lightning App Builder to update, edit, or activate it.
- When you create a Lightning page suggested by the agent, the page is assigned the most commonly used template for its type in your org.
- You can’t apply conditional formatting or visibility rules to components, fields, or dynamic actions when creating a Lightning page via an agent. You can add them to the page later in the Lightning App Builder.
- You can’t add Record Detail, Record Detail - Mobile, Highlights Panel, or Related Lists components when creating a Lightning page via an agent. However, you can add spanning fields, Dynamic Highlights Panel, and Dynamic Related Lists components.
- The Setup agent can't generate Lightning pages in an org that has more than 125,000 fields across supported objects.
- Custom components are added to a generated Lightning page only if the `<ai>` tag and `aiDescription` attribute are specified in the component’s .design or .meta-xml file. For more information, see [Custom XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html) in the Lightning Web Components Developer Guide, or [Aura Component Bundle Design Resources](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_design_files.htm) in the Lightning Aura Components Developer Guide.

#### See Also

- [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&release=264.0.0&type=5 "Salesforce's new agent-driven Setup experience streamlines administrative tasks with the help of an AI assistant. Powered by the Atlas Reasoning Engine, its conversational interface allows you to ask questions or give commands using natural language. Activities such as creating objects, Lightning pages, and flows; managing users and user access; and troubleshooting formulas are more efficient and intuitive, with reduced navigation and fewer clicks.")
- [Salesforce Help: _Lightning Pages_](https://help.salesforce.com/s/articleView?id=platform.lightning_page_overview.htm&language=en_US)