---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b764ca6ef2307d2ec1f58eb2ea3fcdc22878af84b0d400d05042f6a231697403
title: Set Up Pre-Work Brief for Field Service Workers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_einstein_pre_work_brief.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_einstein_pre_work_brief.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06422c5ea93025824635079feba440428bc6530f24ef8ccce0ffd8e936d16caf
description: Show mobile workers a brief that uses generative AI to tell them everything they need to know about their upcoming work order.
products:
  - Field Service
release: "264"
---
# Set Up Pre-Work Brief for Field Service Workers

Show mobile workers a brief that uses generative AI to tell them everything they need to know about their upcoming work order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
                Editions with the Einstein for Field Service add-on or the Agentforce for Field
                Service add-on. Also available in <strong>Einstein 1 Field Service</strong> Edition.</p>
              <p style="margin-bottom:0;">To
                purchase the Einstein for Field Service add-on or the Agentforce for Field Service
                add-on, contact your Salesforce account executive. </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available on the Field Service mobile app for Android and iOS for users with the
              Field Service Mobile license. Also available for Experience Site users using the Field
              Service mobile app.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Setup for Einstein generative AI is available in Lightning Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features and managed package are available in
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions.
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71506e107">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71506e107 ">To build and manage Pre-Work Brief:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71506e107 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71506e107 ">To create and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71506e107 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

- **[Set Up Interactive Pre-Work Brief for Field Service Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_einstein_interactive_pre_work_brief.htm&release=264.0.0&type=5)**  
    Mobile workers can not only see an AI-generated pre-work brief summary, they can now go further and ask follow-up questions about their upcoming work order directly from the pre-work brief widget. Agentforce uses the context from your work order and pre-work brief to answer questions instantly, so you arrive on-site fully prepared.
- **[Pre-Work Brief and Your Data](https://help.salesforce.com/s/articleView?id=service.mfs_einstein_pre_work_brief_data.htm&release=264.0.0&type=5)**  
    The default prompt for Pre-Work Brief uses your data to add context and personalization to your prompt. You can modify this data by editing the flow or the prompt.

## Set Up Permissions

1. [Enable Lightning Data Service for the Field Service mobile app](https://help.salesforce.com/s/articleView?id=service.mfs_lightning_data_service.htm&release=264.0.0&type=5 "Lightning Data Service is an updated technology within the Field Service mobile app. Together with Lightning Web Components (LWCs), you get a powerful way to customize the app and use its latest features, all through using a simple setup.").
2. [Set up permissions for Einstein for Field Service features](https://help.salesforce.com/s/articleView?id=service.fs_einstein_gen_ai_setup.htm&release=264.0.0&type=5 "Get access to Einstein for Field Service Mobile features.").
3. To access the AI Summary Lightning component on the desktop, assign the **Einstein for Service Innovations** permission set to each user who accesses the AI Summary component. See [AI Summary Add-Ons and Permissions](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_permissions.htm&language=en_US).

## Configure Pre-Work Brief for Field Service Mobile

1. Activate the prompt.
    1. From Setup, in the Quick Find box, enter Einstein Generative AI, and then select **Prompt Builder**.
    2. Click **New Prompt Template**.
    3. For Prompt Template Type, select **Field Service Pre-Work Brief**.
    4. Enter a name. The API name is populated for you.
    5. Save your template.
    6. For Resource, select **Flows**, and then select **Field Service Mobile: Generate Pre-Work Brief** or **Field Service Mobile: Modifiable Pre-Work Brief**.
    7. To see a preview of the brief that mobile workers see, for Work Order, enter a work order ID, and click **Preview**.
        
        In the Resolution pane, you can see the prompt that generates the brief. In the Response pane, you can see the brief that the mobile worker sees. If you want to make any changes, see [Modify the Brief](https://help.salesforce.com/s/articleView?id=service.mfs_einstein_pre_work_brief.htm&release=264.0.0&type=5).
    8. Save and activate the prompt template.
2. If the Pre-Work Brief flow doesn’t run, check the fields used in the flow.
    
    1. Review the list of objects and fields used in the flow. See [Pre-Work Brief and Your Data](https://help.salesforce.com/s/articleView?id=service.mfs_einstein_pre_work_brief_data.htm&release=264.0.0&type=5 "The default prompt for Pre-Work Brief uses your data to add context and personalization to your prompt. You can modify this data by editing the flow or the prompt.").
    2. From Setup, go to the Object Manager tab.
    3. Select one of the objects that the brief uses.
    4. Click **Fields & Relationships**.
    5. Check that all of the fields that the brief uses exist in your Salesforce org. If any of the fields don’t exist, delete them from the flow.
    6. Select one of the fields that the brief uses.
    7. Click **Set Field-Level Security**.
    8. Mark the required profiles as **Visible**.
    9. Save your changes and repeat the process for the remaining fields in the required objects.
    10. Give ‌mobile workers permission to access these fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Make sure you provide read access to all the objects used in the flow for the mobile worker.
3. Add the Pre-Work Brief Prompt Template ID field to the page layout.
    1. From Object Manager, open the Work Order object.
    2. Click **Page Layouts** and open the layout that’s assigned to the mobile workers.
    3. Add the Pre-Work Brief Prompt Template ID field to the layout.
    4. Save your changes.
    5. Open the layout that’s assigned to the admin user and add the Pre-Work Brief Prompt Template ID field to the layout.
    6. Save your changes.
    7. From the Work Order object, click **Fields & Relationships**.
    8. Click **Pre-Work Brief Prompt Template ID**.
    9. Click **Set Field-Level Security**.
    10. For the profile of the user who is assigning prompt templates, select **Visible**.
4. In the work order, enter the ID of the prompt template in the Pre-Work Brief Prompt Template ID field. To find the ID, from Prompt Builder, open the prompt template and look at the URL. The ID is located after the phrase EinsteinPromptStudio. For example, if the URL is https://testcom98.test1.my.pc-rnd.salesforce-setup.com/lightning/setup/EinsteinPromptStudio/0hfSG000001SUFVYA4/edit?c\_\_versionId=3vNSG0000000g8v2AA, the ID is 0hfSG000001SUFVYA4.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Instead of manually filling in the Pre-Work Brief Prompt Template ID field for every work order, set up flows to fill in the field for you. See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
5. Ask your mobile workers to pay attention to the brief in the Overview tab of each work order in the Field Service mobile app.
    
    The brief is generated the first time that the mobile worker views the work order when they’re connected to the internet. Mobile Workers can pull to refresh on the Work Order Overview tab to update the pre-work brief. The brief regenerates only if the grounded data used for the prompt has changed since the last generation. The brief is regenerated if the mobile worker opens the work order after 24 hours has passed from when the brief was previously generated.
    
    Mobile workers can also provide feedback about the brief.

## Configure Pre-Work Brief for Desktop

1. Create a new prompt template for desktop access.
    1. From Setup, in the Quick Find box, enter Einstein Generative AI, and then select **Prompt Builder**.
    2. Click **New Prompt Template**.
    3. For Prompt Template Type, select **Record Summary**.
    4. For Prompt Template Name, enter a relevant name, for example, Pre-Work Brief for Desktop.
    5. For Template Description, enter **View the pre-work brief on the desktop.**
    6. For Object Type, select **Work Order** and click **Next**.
    7. For Resource, select **Flows**, and then select either **Field Service Mobile: Generate Pre-Work Brief** or the custom flow you created to generate the pre-work Brief.
    8. Save and activate the prompt template.
2. Add the AI Summary component to the Work Order page layout.
    1. Open the Lightning Page layout for the Work Order.
    2. Add the **AI Summary** component to the page layout.
    3. In the component properties, Prompt Template Type is set as **Record Summary** by default. For Prompt Templates, click **Select** and add the prompt template you created.
    4. Save and activate the page layout.

## Modify the Brief

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Select the Field Service Mobile: Generate Pre-Work Brief flow template.
3. Click **Save As** to create your own version of the flow.
4. Add, modify, or remove elements from the flow. For example, you can make these changes.
    - Modify the Serialize Pre-Work Brief Records action to include additional objects that are required for your business needs.
    - Add fields to the Get Contacts element.
    - Add an element for a custom field that’s used in your Salesforce org.
5. To modify the prompt, from the flow, open the Add Pre-Work Brief Prompt Instructions element. Remove instructions that aren’t relevant to you, or add instructions according to your business needs. For example, consider adding one of these instructions.
    
    - Make sure that the brief is no longer than 200 words.
    - Present the brief in bullet points.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note
    
    - Add examples for what you expect the brief to look like.
    - Avoid telling the prompt to always include a specific field. If the value is missing, generative AI can hallucinate and give you inaccurate results.
6. Connect the prompt template to your version of the flow.
    1. From Setup, in the Quick Find box, enter Einstein Generative AI, and then select **Prompt Builder**.
    2. Click **New Prompt Template**.
    3. For Prompt Template Type, select **Field Service Pre-Work Brief**.
    4. Enter a name. The API name is populated for you.
    5. Save your template.
    6. For Resource, select **Flows**, and then select the flow that you created.
    7. To show a preview of the brief that mobile workers see, for Work Order, enter a work order ID.
    8. Save and activate the prompt template.
7. In the work order, for Prompt Template, enter the prompt template ID. To find the ID, from Prompt Builder, open the prompt template and look at the URL. The ID is located after the phrase EinsteinPromptStudio. For example, if the URL is https://testcom98.test1.my.pc-rnd.salesforce-setup.com/lightning/setup/EinsteinPromptStudio/0hfSG000001SUFVYA4/edit?c\_\_versionId=3vNSG0000000g8v2AA, the ID is 0hfSG000001SUFVYA4
8. If you have various scenarios to address, set up more than one variation of the flow. For example, to create a different type of brief for emergency appointments:
    1. Save another version of the flow and make your changes.
    2. From Prompt Builder, create a prompt template for emergency appointments. For Resource, select the flow that you created for emergency appointments.
    3. In the work order, for Prompt Template, enter the emergency appointments prompt template ID.

![Pre-Work Brief in the Field Service mobile app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_262_einstein_pre_work_brief.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for the output when making business decisions.