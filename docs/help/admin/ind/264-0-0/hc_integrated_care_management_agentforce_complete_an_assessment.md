---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ae348e9585b8fca9b0e5cb4ceb728f978a89dfb1cfddc76706aa22020505fdd
title: Complete an Assessment with Agentforce AI Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_agentforce_complete_an_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_agentforce_complete_an_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03d2977a40821b80878294cdc7fe31dd1e872478a8539fee98984a0a9b9e7dc0
description: Healthcare professionals can leverage generative AI capabilities to streamline assessment selection and completion. Agentforce reads trusted member data to recommend the most relevant assessment and provides AI-suggested responses with clinical reasoning, ensuring efficiency while keeping the care manager fully in control.
products:
  - Health
release: "264"
---
# Complete an Assessment with Agentforce AI Assistance

Healthcare professionals can leverage generative AI capabilities to streamline assessment selection and completion. Agentforce reads trusted member data to recommend the most relevant assessment and provides AI-suggested responses with clinical reasoning, ensuring efficiency while keeping the care manager fully in control.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151479e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151479e71 ">To complete an assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151479e71 ">
              <p>Read and Edit permission on Discovery Framework objects</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Instead of manually evaluating member history to pick an assessment or manually typing every response, Agentforce simplifies the workflow.

1. To see all the available assessments, click the **Assessment Finder** tab.
2. To see most relevant AI-powered assessment suggestions based on a patient’s profile, click the **Show Gen AI Suggestions** button.
3. Click **Start** for the assessment you want to complete.
4. Answer the assessment questions. For details, see [Complete an Assessment](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_complete_assessment.htm&type=5&language=en_US).
5. Review AI-suggested responses by clicking the suggested response icon, if available. Click **Apply Suggestion** to use it, **Cancel** to dismiss it, or edit the text directly before applying it.
6. Click **Submit** when finished.
    
    After you submit an assessment, it appears on the **Completed** tab.
    
    Open a completed assessment in view mode by clicking the Actions button, then **View**.

#### See Also

- [_Salesforce Help_: Complete an Assessment for Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_complete_assessment.htm&type=5&language=en_US)