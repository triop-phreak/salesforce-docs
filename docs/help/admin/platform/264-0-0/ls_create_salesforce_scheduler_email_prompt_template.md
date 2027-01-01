---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d4067ac8cd6a944c46f95b4b9603d05387533df1911e2218e90087ec2ae7f5c
title: Create a Salesforce Scheduler Email Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_salesforce_scheduler_email_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_salesforce_scheduler_email_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd05c77e874773f8c0554c043523c187e3e1e3e2ce6aaadb73d895c56f708f6f
description: Save your end users time from manually writing appointment invitation emails. Create a Salesforce Scheduler Email prompt template to direct a Large Language Model (LLM) to generate personalized appointment invitations by using up-to-the-minute data from your Salesforce objects.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create a Salesforce Scheduler Email Prompt Template

Save your end users time from manually writing appointment invitation emails. Create a Salesforce Scheduler Email prompt template to direct a Large Language Model (LLM) to generate personalized appointment invitations by using up-to-the-minute data from your Salesforce objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Salesforce Scheduler and the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50568e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50568e66 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50568e66 ">Prompt Template Manager and Prompt Template User permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Click **New Prompt Template**.
    1. Select **Salesforce Scheduler Email** as the prompt template type.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note The Salesforce Scheduler Email template type is available only when you enable the Resource Availability Sharing Using Actionable List Salesforce Scheduler setting.
    2. Enter your prompt template name.
    3. If needed, write a description for your prompt template.
        
        The prompt template name appears in the list of prompt templates that your users can choose from in the email composer.
    4. Select an object to include data associated with this object in the generated email.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note You can create a prompt template by using any available objects, but Salesforce Scheduler supports only the prompt templates that you create by using the Appointment Invitation object.
3. To open the Prompt Template Workspace, click **Next**.
    
    Here you can add and revise your prompt template instructions. Write a template from scratch or edit an example template by copying and pasting it into the workspace.
4. To include CRM data in your prompt template, select resources by using the Resource picker.
    
    When the template is resolved into a prompt, the resources are replaced with real data. If you select an object with a polymorphic field, the prompt builder resolves only the name associated with the polymorphic field.
    
    Here’s a sample template with resources from the Resource picker.
    
    ![Salesforce Scheduler email prompt template for appointment invitation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_scheduler_email_prompt_template.jpg)
5. Test the prompt template’s effectiveness.
    1. In the Prompt Preview section, search for and select an object record to test in the Related Record field.
    2. To review a generated response, click **Save & Preview**.
    3. If the response isn’t what you expected, edit the template and repeat the steps until the LLM generates an effective response.
6. Activate the prompt template.

#### See Also

- [Get to Know Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_get_to_know.htm&type=5&language=en_US)
- [Manage Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_manage_prompt_templates.htm&type=5&language=en_US)
- [Share Service Resource Availability with Actionable List Members](https://help.salesforce.com/s/articleView?id=platform.ls_share_srvc_rsrc_avl_with_actionable_list_mbrs.htm&release=264.0.0&type=5 "Make it easy for potential customers to schedule an appointment by sharing your availability. You can send an email invitation to customers with a URL to your calendar. You can generate an appointment invitation only for your availability and not on the behalf of any other service resource.")
- [Enable the Resource Availability Sharing Using Actionable List Setting](https://help.salesforce.com/s/articleView?id=platform.ls_enable_rsrc_avl_sharing_using_actionable_list.htm&release=264.0.0&type=5 "To generate and share the availability of a service resource for potential customers using actionable list, enable the Resource Availability Sharing Using Actionable List setting.")