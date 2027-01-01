---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 543280369349f42ba81daafe5e76b13c58b1486f17e5b949561f472f16c461e9
title: Set Up Agentforce for Pharmacy Benefits Reverification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_agentforce_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c9f913a14dcabf8fba5850278994dec9f1f56e3cdc50adefa3d54ff8803afdf
description: Set up Agentforce for Pharmacy Benefits Reverification to get access to the powerful generative AI features.
products:
  - Life Sciences
release: "264"
---
# Set Up Agentforce for Pharmacy Benefits Reverification

Set up Agentforce for Pharmacy Benefits Reverification to get access to the powerful generative AI features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88078e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88078e71 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88078e71 ">
              <p style="margin-bottom:0;">Access Patient Support Programs using Einstein</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88078e71 ">To manage pharmacy benefits reverification requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88078e71 ">
              <p>Manage Pharmacy Benefits Verification</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Patient Support Programs as a Program Lead</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up Agentforce for Benefits Reverification, you must set up the Pharmacy Benefits Verification feature. See [Org Setup for Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_get_your_org_ready.htm&language=en_US) and [Data Management for Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_manage_data.htm&language=en_US).

1. [Enable Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).
2. Enable Einstein.
    
    See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
3. [Enable Einstein for Patient Support Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_turn_on_einstein.htm&language=en_US).
4. Enable Agentforce Agents, and add an action and topic.
    1. From Setup, in the Quick Find box, enter Agent, and then select **Agentforce Agents**.
    2. Turn on Agentforce Agents.
    3. Turn on Enable the Agentforce (Default) Agent.
    4. Click **New Agent**.
    5. In Agentforce Builder, in the Select an agent section, select **Create from a Template**, and then select **Agentforce Employee Agent**.
    6. Click **Next**, and then click **Next**.
    7. Enter Benefits Reverification Agent as the name.
    8. Enter a description, role, and company name.
    9. Click **Next**, and then click **Create**.
    10. In the Benefits Reverification Agent section, to add a topic, click **New**, and select **Add from asset library**.
    11. Select **Benefits Reverification**, and click **Finish**.
    12. Click **Activate**.
5. Create a custom permission set to provide access to the Benefits Reverification Agent.
    1. In Setup, find and select **Permission Sets**.
    2. Click **New**.
    3. Enter Access Benefits Reverification Agentforce Agent as the label.
    4. Save your changes.
    5. Under Apps, click **Agent Access**, and then click **Edit**.
    6. From the Available Agents section, add **Benefits Reverification Agent** to the Enabled Agents section.
    7. Save your changes.
    8. Click **Permission Set Overview**, and then click **Manage Assignments**.
    9. Click **Add Assignments**, and select the Patient Services Programs user.
    10. Save your changes.
6. Enable Discovery Framework, deploy Sample Template, and activate Omniscript.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on Discovery Framework, Enhanced Questions, Import or Export and Sample Templates.
    3. In Setup, find and select **Discovery Framework Sample Templates**.
    4. Deploy Benefits Reverification Assessment with Available new Version as v2.
    5. From the App Launcher, find and select **Omniscripts**.
    6. From the Omniscript list view, select **Reverify Patient’s Personal and Healthcare Details**.
    7. Click **Activate**, and then save your changes.
7. Enable External User Assessments.
    1. From Setup, in the Quick Find box, enter Assessment, and then select **Assessment Settings**.
    2. Turn on External User Assessments.
8. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) for patients to log in as guest users and take the assessment.
9. [Create and assign Guest User permissions for Discovery Framework Access](https://help.salesforce.com/s/articleView?id=ind.grant_digital_experience_guest_user_access_to_discovery_framework_omniscripts.htm&language=en_US).
10. Create sharing rules for the Omni Process object.
    
    See [Create Sharing Rules for Digital Experience Guest Users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_sharing_rules_for_digital_experience_guest_users_7680.htm&language=en_US).
11. Set up the Experience Cloud URL for Patient Support Programs.
    1. From Setup, in the Quick Find box, enter Life Sciences (for Life Sciences Cloud), or Health Cloud (for Health Cloud). Then select **Patient Support Program Settings**.
    2. Under the Experience Cloud Site section, click **Edit**, and enter the URL of the Experience Cloud site that you set up earlier.
    3. Save your changes.
12. [Create and add the Draft Benefits Reverification Email Agent quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_generate_benefits_verification_email_action.htm&release=264.0.0&type=5 "Create an agent quick action to draft and send emails to patients for benefits reverification, and add the action on the care benefit verify request record page.").
13. [Create and add the Summarize Patient Response Agent quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_summarize_patient_response_action.htm&release=264.0.0&type=5 "Create an agent quick action to summarize patient response for benefits reverification, and add the agent on the care benefit verify request record page.").

- **[Create and Add the Drafts Benefits Reverification Email Agent Quick Action](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_generate_benefits_verification_email_action.htm&release=264.0.0&type=5)**  
    Create an agent quick action to draft and send emails to patients for benefits reverification, and add the action on the care benefit verify request record page.
- **[Create and Add the Summarize Patient Response Agent Quick Action](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_summarize_patient_response_action.htm&release=264.0.0&type=5)**  
    Create an agent quick action to summarize patient response for benefits reverification, and add the agent on the care benefit verify request record page.

#### See Also

- [_Salesforce Help_: Permission Sets for Pharmacy Benefits Verification Users](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_assign_permission_set.htm&language=en_US)
- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [_Salesforce Help_: Discovery Framework Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_discovery_framework.htm&language=en_US)
- [_Salesforce Help_: Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&language=en_US)
- [_Salesforce Help_: Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)
- [_Salesforce Help_: Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)
- [_Salesforce Help_: Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US)