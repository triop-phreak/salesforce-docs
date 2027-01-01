---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20335a715b71e631ed20c485a30cddf679b51ea99370fd1b31b98469bd115584
title: Publish a Blueprint in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee6e656a7cb89f31bb80f30725f4f8c309703bc08235761e7477a303eeebdae
description: Publish a blueprint to make it available for others to use in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Publish a Blueprint in Regrello

Publish a blueprint to make it available for others to use in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d25224e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25224e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">To create a blueprint from scratch, using AI, or by importing a .rex file in
              Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">Admin role or Creator role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">
              <p style="margin-bottom:0;">To create a blueprint by importing a .docx file in Regrello:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">Admin role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">To publish a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">Admin role or Publisher role with View access for the blueprint</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25224e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

1. In the navigation sidebar, click **Blueprints**.
2. Locate the blueprint that you want to publish.
3. Click the three-dot dropdown list next to the blueprint's name.
4. Click **Publish blueprint**.
5. If needed, enter version notes to differentiate this new published version from any other versions.
    
    Users with the Publisher role and View access can’t enter version notes. They need Edit access. If you don't want to give the Publisher Edit access, enter the version notes in the About tab of the blueprint.
6. Click **Publish**.

The blueprint is published and available for others to use to start workflows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note If your blueprint includes AI agent tasks, each task must have a saved plan before you can publish. Open the AI agent task, go to the **Test** tab, run the agent, and save the plan. The plan locks on publish. See [Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5 "Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note If you can't publish a blueprint, your blueprint might exceed a blueprint limit. Resolve the exceeded limit, and then publish. See [Blueprint Limits in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_limits.htm&release=264.0.0&type=5 "Blueprints have limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints.").

#### See Also

- [Blueprint Limits in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_limits.htm&release=264.0.0&type=5 "Blueprints have limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints.")