---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6947433679987c8c033bfb7c5e36ceb102abeebc79efe6ebb34436d60e9e48
title: Set Up Subagent for Knowledge Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_creation_subagent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_creation_subagent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b31edec831e66c00c5da45e5b4b87568ff21d6bbb7e7b1db30c264d4545212
description: Add the Knowledge Article From Template subagent to your employee agent so reps can create Knowledge articles conversationally through Agentforce. The Knowledge Article From Template subagent includes the Create Knowledge Article From Template action.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Subagent for Knowledge Creation

Add the Knowledge Article From Template subagent to your employee agent so reps can create Knowledge articles conversationally through Agentforce. The Knowledge Article From Template subagent includes the Create Knowledge Article From Template action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions. Required add-on licenses vary by agent type.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66057e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66057e70 ">To set up Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66057e70 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up the subagent for Knowledge Creation, make sure that you have [set up Einstein Knowledge Creation](https://help.salesforce.com/s/articleView?id=service.knowledge_creation_set_up.htm&type=5&language=en_US).

In Agentforce Studio, add the Knowledge Article From Template subagent to your employee agent. See [Add a Subagent to Your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US).