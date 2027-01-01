---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdad0ef1c8a9c90b2a7acde2a40f285ab7ec2e50b847ffb094cf367f9dae2bfb
title: Add a Custom HTTP Integration to a Blueprint in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_integrations_custom_http_blueprint.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations_custom_http_blueprint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3037c0c351abdba0011e44d2fb2120703954742b10e0116826b2fcebe6b8783
description: Add a custom HTTP automation task to a blueprint stage to automatically send or retrieve data when a workflow reaches that stage.
products:
  - Cross Cloud
release: "264"
---
# Add a Custom HTTP Integration to a Blueprint in Regrello

Add a custom HTTP automation task to a blueprint stage to automatically send or retrieve data when a workflow reaches that stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d26894e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26894e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26894e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26894e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26894e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

After you create a custom HTTP integration, you can add it to a blueprint as an automation task. The task runs automatically when the workflow reaches it. No user action required. The integration gets or sends data and passes the results forward to subsequent tasks.

To create a custom HTTP integration first, see [Create a Custom HTTP Integration in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations_custom_http_create.htm&release=264.0.0&type=5 "Create a Custom HTTP integration to connect Regrello to an external API. Use Custom HTTP integrations to send or retrieve data during workflow execution.").

1. [Create a blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.") or [edit an existing blueprint](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_edit.htm&release=264.0.0&type=5 "Open an existing blueprint for editing to add stages, tasks, automations, or other changes.").
2. In the blueprint, in the stage where you want to add the automation, click **\+ Automation**.
3. Point to **Custom HTTP** and select the name of the integration that you want to use.
4. Optionally, enter a different name for the task.
    
    The name of the custom HTTP integration is the default name.
5. Optionally, for Description, enter a description of what the automation does.
6. For Start, select when you want the automation task to run.
7. (Optionally, add any inputs required by the integration.
8. Click **Add**.

The automation task is added to the stage. When a workflow reaches this stage, Regrello runs the integration automatically, and the extracted values are available to subsequent tasks as field values.

#### See Also

- [Create a Custom HTTP Integration in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations_custom_http_create.htm&release=264.0.0&type=5 "Create a Custom HTTP integration to connect Regrello to an external API. Use Custom HTTP integrations to send or retrieve data during workflow execution.")
- [Example Simple Custom HTTP Integration in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations_custom_http_example.htm&release=264.0.0&type=5 "Walk through an end-to-end example of creating a custom HTTP integration that looks up city and state information for a US postal code, and then adding it to a blueprint as an automation task.")