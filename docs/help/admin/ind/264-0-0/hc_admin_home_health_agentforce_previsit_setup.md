---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d134a99340219cc8c12040e4fa4552f7b6fb22ae304dd2c1ed27626b4aaa2dd1
title: Configure the Prompt Template and Flow for Home Healthcare Pre-Visit Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_previsit_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_previsit_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c1e0790dba56e5412fa72826029595716aa8dd3878d5ba774e2736bfaaaffda
description: Equip your care resources with a pre-visit audio briefing that summarizes the patient's history, preferences, and upcoming visit details. Care resources use the Field Service mobile app to listen hands-free and safely absorb critical clinical information while driving to the home visit. Clone, activate, and establish the link between the Generate Home Healthcare Pre-Visit Summary prompt template and the Set Prompt Template for Pre-Visit Home Healthcare Summary flow.
products:
  - Health
release: "264"
---
# Configure the Prompt Template and Flow for Home Healthcare Pre-Visit Summary

Equip your care resources with a pre-visit audio briefing that summarizes the patient's history, preferences, and upcoming visit details. Care resources use the Field Service mobile app to listen hands-free and safely absorb critical clinical information while driving to the home visit. Clone, activate, and establish the link between the Generate Home Healthcare Pre-Visit Summary prompt template and the Set Prompt Template for Pre-Visit Home Healthcare Summary flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170217e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170217e66 ">To configure prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170217e66 ">
              <p> Prompt Template Manager permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170217e66 ">To clone and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170217e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. [Create a prompt template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US) similar to the Generate Home Healthcare Pre-Visit Summary prompt template.
    
    Make sure you use the Field Service Pre-Work Brief template type similar to the original template.
2. Copy the content and instructions from the original template to the new one. In addition, you can customize the template as required.
3. When you're ready to activate the template and make it available to your users, click **Activate**.
4. Find the ID of the activated custom prompt template and make a note of it.
    
    To find the ID, from Prompt Builder, open the prompt template and look at the URL. The ID is located after the phrase EinsteinPromptStudio. For example, if the URL is https://testcom98.test1.my.pc-rnd.salesforce-setup.com/lightning/setup/EinsteinPromptStudio/0hfSG000001SUFVYA4/edit?c\_\_versionId=3vNSG0000000g8v2AA, the ID is 0hfSG000001SUFVYA4.
5. Configure the Set Prompt Template for Pre-Visit Home Healthcare Summary flow.
    1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
    2. Find and select the Set Prompt Template for Pre-Visit Home Healthcare Summary flow.
    3. Click **Save As**.
    4. Enter a label, API name, and description for the cloned version, and then save your changes.
    5. Update the default value of the preVisitSummaryPromptTemplateId input variable with the ID of the custom prompt template that you created earlier.
    6. Review the flow's elements and attributes. Update the elements only if you need to customize the flow further.
    7. Save your changes and activate your flow.

The prompt template and flow are now ready for use.

When a Care Service Visit record is created or updated, the flow first identifies the associated work order. Then, the flow updates the Pre-Work Brief Prompt Template ID field on the Work Order record with the ID of the custom prompt template that you configured.

Home Health uses this prompt template to generate the pre-visit summary for the visit.