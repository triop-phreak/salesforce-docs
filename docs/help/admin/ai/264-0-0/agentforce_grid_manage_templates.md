---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdf9fc5f6b366f4741b682e3e9307e04ae0ad274e5af55709dd865072ef77996
title: Manage an Agentforce Grid Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid_manage_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid_manage_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2dd7368cc66603af0bbdb28dd4de105df8b20d355225b78907d5472892e9bc
description: When you update a Grid that's published as a template, you can push those changes to the template without creating a duplicate. Updates don't affect grids previously created from the template. You can also delete templates that aren’t in use. You can delete templates that you created, but not templates created by others or by Salesforce. Deletion is permanent and there's no way to restore a deleted template. Grids previously created from the template continue to work normally.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage an Agentforce Grid Template

When you update a Grid that's published as a template, you can push those changes to the template without creating a duplicate. Updates don't affect grids previously created from the template. You can also delete templates that aren’t in use. You can delete templates that you created, but not templates created by others or by Salesforce. Deletion is permanent and there's no way to restore a deleted template. Grids previously created from the template continue to work normally.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101188e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101188e80 ">To create templates from a grid:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101188e80 ">Manage Agentforce Grids</td>

          </tr>
        </tbody>
      </table>

1. Open the source Grid. In the Grid top bar, click **Update Template**.
2. Update the name, description, or category if needed.
3. Click **Update**.
4. To delete a grid, click **Browse Templates** on the Agentforce Grid home page.
5. Click **Details** on the card of the template that you want to remove.
6. Click **Delete**.