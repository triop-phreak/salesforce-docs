---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5489c2ec082f039b0ae97d3ccec47286ca0f645eafad87fc9e1e8dd962496d3e
title: Update Spiff Object Mappings in a Copied Workato Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_workato_recipe_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_workato_recipe_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e07ef66a4125c300175f19809de2ef3118df27352891bfd5146881b40334574b
description: Object mapping IDs are unique to each Salesforce Spiff environment, even when the mapping names match. When you edit a Spiff action in a Workato recipe, the Spiff connector shows the mapping name and sends the mapping ID to the Spiff webhook. A copied recipe keeps the mapping ID from the source environment, so any Spiff connector step that uses the target connection returns an HTTP 401 error. To fix the error, select the mapping again in each of those steps.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Update Spiff Object Mappings in a Copied Workato Recipe

Object mapping IDs are unique to each Salesforce Spiff environment, even when the mapping names match. When you edit a Spiff action in a Workato recipe, the Spiff connector shows the mapping name and sends the mapping ID to the Spiff webhook. A copied recipe keeps the mapping ID from the source environment, so any Spiff connector step that uses the target connection returns an HTTP 401 error. To fix the error, select the mapping again in each of those steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12322e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12322e38 ">To update object mappings in a copied sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12322e38 ">
              <p>Workato access</p>
              <p>AND</p>
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Connectors: Edit</li>

                <li>Data Sources: Sync</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you complete the following steps, create a new connector for each sandbox. Do not edit the existing production connector, or you will break existing recipes. See [Configure Workato in a Salesforce Spiff Sandbox](https://help.salesforce.com/s/articleView?id=sales.spiff_workato_sandboxes.htm&release=264.0.0&type=5 "Configure Workato in a Salesforce Spiff sandbox to test data integrations before deploying changes to production. The sandbox uses your production company's Workato account, so you can copy and reuse existing recipes and connections without re-creating them from scratch.").

1. Open the copied recipe. If the recipe is running, click **Stop recipe**.
    
    Workato blocks edits to a running recipe.
2. On the **Connections** tab, confirm that every Spiff step uses the connection for the target environment.
    
    The connection uses that environment's subdomain, connector ID, and current webhook secret. If a step uses the source connection, switch the step to the target connection.
3. In each Spiff step that upserts or deletes records, select the object mapping again.
    
    Repeat this selection for upsert, bulk upsert, delete, and bulk delete steps.
    
    1. Open the step and find the mapping dropdown menu at the top of the step.
        
        The menu label is the object name.
    2. From the dropdown menu, select the object again.
        
        The menu loads mappings from the target connection, and the selection stores that environment's mapping ID.
    3. If the menu already shows the correct object name, select a different object, and then select the original object.
        
        Workato stores the new ID only after the selection changes.
4. Map the input fields again.
    
    The field list is rebuilt from the selected mapping, so datapills can drop or shift. A datapill is a field value carried from an earlier recipe step. On each field, restore any missing datapills.
5. Save the recipe, run a test job, and open the job.
    
    The request URL contains /\_webhook/mapping/ followed by the mapping ID for this environment. The step completes successfully.
6. Start the recipe.