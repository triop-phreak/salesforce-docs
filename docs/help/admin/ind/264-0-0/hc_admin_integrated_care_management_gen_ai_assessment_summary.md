---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5548339a971050ade8ee694b692866e4ead6e753d520328f9b72fde266c40424
title: Generative AI Assessment Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_gen_ai_assessment_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_gen_ai_assessment_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 895269f31e89731f2dcac0032e5d80b7902b6698a18f7b520fbedaa03ef8a30b
description: Help care teams to generate an AI-powered summary of completed assessments. Users can generate a summary from the Assessment component on a record page or from the assessment acknowledgment page. You can also control whether suggested actions appear with the generated summary. Equip care managers with intelligent treatment pathways to reduce manual planning efforts and standardize patient care. Accelerate overall clinical workflows and improve patient outcomes through faster intervention routing.
products:
  - Health
release: "264"
---
# Generative AI Assessment Summary

Help care teams to generate an AI-powered summary of completed assessments. Users can generate a summary from the Assessment component on a record page or from the assessment acknowledgment page. You can also control whether suggested actions appear with the generated summary. Equip care managers with intelligent treatment pathways to reduce manual planning efforts and standardize patient care. Accelerate overall clinical workflows and improve patient outcomes through faster intervention routing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Care managers often spend significant time manually analyzing lengthy assessments, which can contain up to 400 questions. The Assessment Summary feature automates this analysis by transforming long lists of questions and answers into a concise, actionable summary. This feature helps care teams quickly identify patient needs, compare past and present health statuses, and take immediate action.

## How Assessment Summarization Works

- **Generate Summary**
    - The Summarize button is available on completed assessments and acknowledgment pages. It triggers the system to gather current and previously submitted assessment questions and responses.
    - The system generates a secure PDF document and sends the document as a source to the Generate Assessment Summary prompt template. This template pulls data from the Account ID, the generated assessment PDF, Member 360 data, and configured quick actions to generate the summary. You can update the prompt template as per your business needs. For example, you can update the instructions, add more sections, or generate only one key insight instead of three.
        
        For more information on the LLM models supporting PDFs, see [LLM Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_multimodal_support.htm&type=5&language=en_US).
- **View Summary**
    
    The assessment summary is displayed using a flexible, easy-to-read layout on the patient's record:
    
    - Key Drivers: Highlights critical patient details, including active conditions, symptoms, and medications.
    - Historical Comparisons: Compares the current assessment against past submissions so care teams can track progress.
    - Navigable Sources: Provides links to the original answers for quick verification.
    - Dynamic Layout: The summary displays as a series of cards. If the prompt template generates more than three cards, the layout automatically accommodates horizontal scrolling.
    
    To ensure fast load times and save processing resources, the generated summary is saved directly to the Assessment Summary field on the Assessment object.
- **Take Action**
    - Suggested actions are generated along with the summary as next steps for the care team. Your care managers can either accept or reject a suggestion.
    - The feature includes two built-in actions for care plans: **Update Care Plan** and **Create Care Plan**. These actions streamline your workflow by skipping redundant steps (like selecting a template) and taking you directly to the final confirmation page.
    - You can also create custom global actions and object-specific quick actions as required.

- **[Enable Generative AI Assessment Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable_assessment_summary.htm&release=264.0.0&type=5)**  
    Turn on the required org preference and select the prompt template used to generate assessment summaries. These settings enable the feature for users who have the required access. The selected prompt template determines the instructions and context used to generate an assessment summary.
- **[Assign Permission Sets for Assessment Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_permission.htm&release=264.0.0&type=5)**  
    Assign permissions according to each user's responsibilities. Care coordinators need the appropriate permissions to generate a summary and manage suggested actions.
- **[Customize the Assessment Summary Flexcard Component](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_flexcard.htm&release=264.0.0&type=5)**  
    Clone and configure the Generative AI Assessment Summary Flexcard to manage suggested actions and custom components. You can either show or hide the Suggested Actions section as per your business requirements. Similarly, you can replace the existing component to use your own custom component. Activate your tailored design to equip care managers with instant and more relevant AI-driven patient assessment insights.
- **[Configure the Acknowledgment Page for Assessment Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_acknowledgment.htm&release=264.0.0&type=5)**  
    Verify and update all your existing assessment Omniscripts to include the custom Lightning component and show the Summarize button on the final acknowledgment page. Give care managers instant access to consolidated patient insights immediately after assessment completion.
- **[Set up Suggested Actions for Assessment Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management__assessment_summary_suggested_actions.htm&release=264.0.0&type=5)**  
    Map your decision tables and MCG integration definitions within the Integrated Care Management settings page to trigger automated suggestions from assessment summaries. By default, all global actions and custom actions for creating and updating care plans are available as suggested actions. In addition, you can create custom global actions and object-specific quick actions to enable seamless updates directly from the summary.

#### See Also

- [_Salesforce Help_: Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management.htm&type=5&language=en_US)