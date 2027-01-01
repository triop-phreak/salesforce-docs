---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5ac83e4e1395eea6ff14fbae8b107ede5b6b70f603a4be42d73a644db46d21e
title: Set Up Agentforce Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4a17e9e1d11d7b4c705d7adab7b8805b1a5270c2795e774fbf817d5477bdd4b
description: To begin using Agentforce Grid, first enable Einstein and assign the necessary permissions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set Up Agentforce Grid

To begin using Agentforce Grid, first enable Einstein and assign the necessary permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93633e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93633e80 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93633e80 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
2. Enable **Turn on Einstein**.
3. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
4. Click **New**.
5. Enter your permission set information.
6. Select the types of users for the permission set. Select a specific user or permission set license. Or, if you’re assigning users with different licenses to the permission set, select **None**.
7. Add the Manage Agentforce Grids permission.
8. Assign the permission set to your users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

To include prompt templates as an option, make sure that your users also have either the Prompt Template Manager or Prompt Template User permission set.