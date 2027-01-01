---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8296237808cda8211450dacd38d3b3fe526c38d5281ceae7527a28e78117b62
title: Setup | Summarize OAuth in Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/setup_agent_action_summarize_oauth_in_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_summarize_oauth_in_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: befc68a7c40084f07263227c433d74543866f3b667541c9a2d680b2a3539419c
description: Generates a summary of the OAuth configurations for a connected app. The summary output includes general information about the connected app as well as configurations and descriptions of all enabled OAuth Settings and Policies fields. This action is related to the Migrate Connected App feature.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Setup | Summarize OAuth in Connected App

Generates a summary of the OAuth configurations for a connected app. The summary output includes general information about the connected app as well as configurations and descriptions of all enabled OAuth Settings and Policies fields. This action is related to the Migrate Connected App feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d165505e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165505e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d165505e77 d165505e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This action is no longer being updated. We recommend that you use Setup with Agentforce, which can help with many more administrative tasks and is automatically updated with new functionality. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SummarizeOAuthConnectedApp</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Summarize OAuth in Connected App (summarizeConnectedApp)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

This agent action calls the Summarize OAuth in Connected App standard invocable action and returns a description of the connected app’s OAuth configuration.

To provide a connected app summary, the agent might ask for the connected app's application ID. The application ID is found in the URL for the connected app settings page. It's an alphanumeric string that starts with 06P and appears in the URL after **applicationId%3D**.

The Summarize OAuth in Connected App action returns a list of general information about the connected app as well as its OAuth policies and settings. The summary also provides a description for each configuration.

#### See Also

- [_User Interface API Developer Guide:_ All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm)
- [_Salesforce Help:_ Connected App to External Client App Migration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5&language=en_US)