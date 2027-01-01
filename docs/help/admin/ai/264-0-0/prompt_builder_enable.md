---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8217f35f84bed2778ee39de66193d2254b599316f0279a3b15b3a6cb62f98344
title: Enable Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71e5998dd1e08ba883314f92c32365bcea173b8a4e67e7780400b87c5a0b43b7
description: Enable Einstein in your organization and assign users the appropriate permission set to use Prompt Builder.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Enable Prompt Builder

Enable Einstein in your organization and assign users the appropriate permission set to use Prompt Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178914e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e34 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e34 ">
              <p>Prompt Template Manager permission set</p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates</li>

              </ul>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e34 ">To run prompt templates using generative AI features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e34 ">
              <p>Prompt Template User permission set</p>
              <ul>
                <li>Execute Prompt Templates</li>

              </ul>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application permission set</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178914e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e90 ">To create and manage prompt templates in Prompt Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e90 ">Prompt Template Manager permission set</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e90 ">To access and run prompt templates outside Prompt Builder</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178914e90 ">Prompt Template User permission set</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If you’re working from a scratch org, add Prompt Builder to your definition file before enabling Einstein. See [Scratch Org Features](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#so_einsteingenerativeai).

1. Follow [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&release=264.0.0&type=5 "Set up Einstein generative AI to get access to powerful generative AI features.").
2. (Optional) To use prompt templates with sales emails, activate Sales Emails.
    1. From Setup, in the Quick Find box, enter Einstein Sales, and then select Einstein for Sales.
    2. Enable Sales Emails. It can take a few minutes before the feature is ready to use.
3. Assign the Prompt Template Manager permission set to users that need to create and manage prompt templates in Prompt Builder.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. From the Permission Sets list view, click **Prompt Template Manager**.
    3. From the Prompt Template Manager detail page, click **Manage Assignments** and **Add Assignments**.
    4. Select the checkboxes next to the names of the users, including yourself, that you want assigned to the permission set, and click **Next**. To add a user to the Prompt Template Manager permission set, the user must have access to Setup.
    5. Click **Assign**.
    
    Assign the separate **Prompt Template User** permission set for end users that need to access and run prompt templates.
4. Refresh the page so that Prompt Builder is now visible in Setup.
5. To open Prompt Builder from Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
    
    ![Prompt Builder Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_setup.png)

#### See Also

- [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&release=264.0.0&type=5 "Select the type of prompt template to create based on your use case. Based on the template type, define the resources available for the template.")
- [Troubleshoot Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_troubleshoot.htm&release=264.0.0&type=5 "Solve common prompt template issues.")