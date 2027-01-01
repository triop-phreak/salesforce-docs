---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fd0a563a7463d836b6ab73fdcf0d3bba8f2ecfddae44dc11a3eae038c4e40eb
title: View Patient Home Healthcare Summary and Service Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_agentforce_view_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_agentforce_view_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9654410e1a546221603e6ba793f982ab578385df47704a12bd342373d75836ef
description: Use Agentforce to get a timely, rich-text summary of a patient’s complete profile and history without navigating multiple pages and tabs. Improve productivity, patient engagement, and home healthcare outcomes with personalized health-related recommendations for patients.
products:
  - Health
release: "264"
---
# View Patient Home Healthcare Summary and Service Recommendations

Use Agentforce to get a timely, rich-text summary of a patient’s complete profile and history without navigating multiple pages and tabs. Improve productivity, patient engagement, and home healthcare outcomes with personalized health-related recommendations for patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, Salesforce Voice, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218638e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218638e66 ">To view the summary and recommendations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218638e66 ">
              <p>Context Service Runtime </p>
              <p>AND</p>
              <p>Data Cloud
                User</p>
              <p>AND</p>
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Home Health Assistive
                Agent</p>
              <p>AND</p>
              <p>Home Health Quote</p>
              <p>AND</p>
              <p>Prompt Template
                User</p>
              <p>AND</p>
              <p>Service Cloud User</p>
              <p>AND</p>
              <p>Salesforce Voice</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Custom permission set created by your Salesforce admin to access the agent for
                patient home healthcare</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

Agentforce analyzes and condenses large volumes of patient data stored in these objects and provides care coordinators an informative summary and recommendation to make informed clinical decisions.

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
- Work Types
- Member Plans
- Coverage Benefits

1. Do one of the following.
    - From the App Launcher, find and select **Home Health**. On the Accounts tab, open the patient’s record page.
    - From the App Launcher, find and select **Voice Calls**, and select the voice call of the patient.
2. Open the Agentforce panel and select the agent for Home Health if it isn't selected by default.
3. Click **Summarize Patient Home Healthcare Details**. If you're on the Voice Call record page, the agent might ask you to provide the patient account name as an additional input.
    
    Agentforce analyzes your request and summarizes the patient details. You see patient medical information such as present health issues, medical history, allergies, vaccination, and care assessment and patient home healthcare information such as opportunities, clinical service requests, and member plans.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note By default, you see the patient summary for the past six months. To see data for a particular time period within six months, provide specific instructions to the agent.
4. Click **Get Recommendations for Patient Home Healthcare**. If you're on the Voice Call record page, the agent might ask you to provide the patient account name as an additional input.
    
    Agentforce shows a list of recommended services and related services for the patient based on the patient's medical information and the data library set up by your Salesforce admin.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you face any issues in viewing the results, reach out to your Salesforce admin. For more information, see [Set Up Agentforce for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce.htm&type=5&language=en_US).