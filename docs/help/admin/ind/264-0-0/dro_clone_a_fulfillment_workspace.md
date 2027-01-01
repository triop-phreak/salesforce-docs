---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 353fe670bd1cec2248329a35fe99fb8578f564a79bd8d39f9a456a5047611290
title: Clone a Fulfillment Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_clone_a_fulfillment_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_clone_a_fulfillment_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16a10f41f1145e61c3735b328624c50a5f3736d82356c3536eaf764fada1181b
description: Copy a fulfillment workspace and its supported design-time records to create a starting point for a new orchestration design. Changes to the cloned workspace don’t affect the source workspace.
products:
  - Revenue Cloud
release: "264"
---
# Clone a Fulfillment Workspace

Copy a fulfillment workspace and its supported design-time records to create a starting point for a new orchestration design. Changes to the cloned workspace don’t affect the source workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116532e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116532e63 ">To clone a fulfillment workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116532e63 ">DRO Admin</td>

          </tr>
        </tbody>
      </table>

When you deep clone a fulfillment workspace with the preconfigured context definition FulfillmentWorkspaceDeepCloneContext, it copies the fulfillment workspace, workspace items, step definition groups, step definitions, and step dependency definitions. To include supported custom fields or objects, configure a context definition that extends FulfillmentWorkspaceDeepCloneContext. Optionally, you can also configure an expression set to transform field values during cloning. See [Configure Deep Cloning for Fulfillment Workspaces](https://help.salesforce.com/s/articleView?id=ind.dro_configure_fulfillment_workspace_deep_cloning.htm&release=264.0.0&type=5 "Deep cloning uses the preconfigured context definition FulfillmentWorkspaceDeepCloneContext by default. Configure deep clone settings to include supported custom fields or objects, or to transform field values during cloning.").

Before you clone a fulfillment workspace, review these considerations.

- Records outside the workspace aren't cloned, such as flows, queues, users, integration definitions, OmniScripts, and expression sets. The cloned records continue to reference the external records.
- Execute On and Resume On rulesets aren't copied. They're not included in the cloned workspace.
- You can clone a maximum of 500 records, including records in the source workspace and records created in the cloned workspace.

1. From the App Launcher, find and select **Dynamic Revenue Orchestrator**.
2. From the app navigation menu, find and select **Fulfillment Workspaces**.
3. Open the fulfillment workspace that you want to clone.
4. From the action menu, select **Deep Clone**.
5. Enter a unique name for the cloned workspace, and then click **Deep Clone**.
    
    The workspace name is prefilled with the source workspace name and a prefix.
    
    ![Deep clone confirmation showing the copied workspace object types and record counts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_deep_clone_fulfillment_workspace.png)
    
    The Deep Clone Fulfillment Workspace window confirms that cloning succeeded and lists the copied object types and record counts.
6. To continue designing the cloned workspace, click **View Cloned Fulfillment Workspace**.