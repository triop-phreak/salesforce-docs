---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c88d401434957e67e7c2864a34df397e7e36c31e9ef8be938c82f49d9ebe0d9d
title: View Patient Healthcare Summary and Service Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_agentforce_view_patient_healthcare_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_agentforce_view_patient_healthcare_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b096a5316b9ed1ca843ff7f00d0ac61f8c862a3ae4020bde5b5477be3ca31db6
description: Unify your patient information into a single, actionable view with Agentforce for healthcare. Use AI agents to analyze and condense complete patient information into a rich summary and receive personalized care recommendations. Unlock superior efficiency and a higher standard of patient care by reducing tedious manual reviews of patient profiles.
products:
  - Health
release: "264"
---
# View Patient Healthcare Summary and Service Recommendations

Unify your patient information into a single, actionable view with Agentforce for healthcare. Use AI agents to analyze and condense complete patient information into a rich summary and receive personalized care recommendations. Unlock superior efficiency and a higher standard of patient care by reducing tedious manual reviews of patient profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180697e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180697e66 ">To view the summary and recommendations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180697e66 ">
              <p>Care Plans Access</p>
              <p>AND</p>
              <p>Context Service Runtime </p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Health Assistive Agent</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Custom permission set created by your Salesforce admin to access the agent for
                patient healthcare</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

Equip your healthcare professionals with an informative summary of patient data stored in these objects and help them to make faster, more insightful clinical decisions.

- Account
- Health Conditions
- Clinical Encounters
- Medication Requests
- Patient Medical Procedures
- Care Observations
- Allergy Intolerances
- Patient Immunizations
- Care Plans
- Goal Assignments
- Care Gaps
- Opportunities
- Clinical Service Requests
- Member Plans
- Coverage Benefits

1. Go to any page in the org such as the patient's record page or service appointment list page.
2. Open the Agentforce panel and select the agent for patient healthcare if it isn't selected by default.
3. Enter an utterance for summarizing patient details. For example, enter Summarize healthcare details of patient Charles Green. If the Agentforce panel shows quick actions for patient summaries, you can directly select the action.
    
    Agentforce analyzes your request and summarizes the patient details. You see patient medical information such as present health issues, medical history, allergies, vaccination, and care assessment and patient healthcare information such as opportunities, clinical service requests, and member plans.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note By default, you see the patient summary for the past six months. To see data for a particular time period within six months, provide specific instructions to the agent.
4. Click **Get Healthcare Recommendations**.
    
    Agentforce shows a list of recommended healthcare services for the patient based on the patient's medical information and the data library that's set up by your Salesforce admin.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you face any issues in viewing the results, reach out to your Salesforce admin. For more information, see [Set Up Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_patient_summary.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Set Up Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_patient_summary.htm&type=5&language=en_US)
- [_Salesforce Help_: Summarize Patient Healthcare Details Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&type=5&language=en_US)