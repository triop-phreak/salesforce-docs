---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b33a88b8925a483f43a45e9968a56f1e6b85d61613cc1766fb7ce5ae5dc26f88
title: Complete Assessments with Ambient Listening
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_complete_assessments_ambient_listening.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_complete_assessments_ambient_listening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21caa80a8af560f011ed44929733845c93e4b001b88e4410f856da6ed9f1ec76
description: As a clinician, use the ambient listening capability in your Salesforce Field Service app to eliminate manual data entry when completing home healthcare assessments. Speak naturally with your patient while the AI automatically transcribes the conversation and populates the relevant assessment fields. Review the autofilled suggestions carefully to validate the clinical data before final submission. Leverage intuitive, per-field prompts to resolve any information conflicts manually and maintain complete control over the patient record.
products:
  - Health
release: "264"
---
# Complete Assessments with Ambient Listening

As a clinician, use the ambient listening capability in your Salesforce Field Service app to eliminate manual data entry when completing home healthcare assessments. Speak naturally with your patient while the AI automatically transcribes the conversation and populates the relevant assessment fields. Review the autofilled suggestions carefully to validate the clinical data before final submission. Leverage intuitive, per-field prompts to resolve any information conflicts manually and maintain complete control over the patient record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses, and the Field Service mobile app</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176604e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176604e60 ">To complete assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176604e60 ">
              <p>Home Health Clinician</p>
              <p>AND</p>
              <p>Home Health Clinician Field
                Access</p>
              <p>AND</p>
              <p>Home Health Assistive Agent</p>
              <p>AND</p>
              <p>Einstein Field
                Service User</p>
              <p>AND</p>
              <p>Field Service Resource
                Permissions</p>
              <p>AND</p>
              <p style="margin-bottom:0;">The <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&amp;language=en_US&amp;type=5" target="_blank">permission set</a> that you created for
                unmetered AI usage.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Some assessment questions might not support ambient listening. Provide the response manually in those fields.

You must have the Field Service mobile app installed on your device.

1. Open the Field Service mobile app.
2. On the Schedule tab, tap a visit and review the visit details.
3. To view the patient's clinical details and to make the data available for offline mode, tap **Actions** and select **Patient Details**.
4. Go to the Assessments tab and select the required assessment from the Library tab.
5. Click **Start**.
6. For general questions such as patient name, specify the response.
7. When you are ready to start the conversation with the patient, click ![Microphone icon to start ambient listening](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/microphone.png) next to Start AI Listening.
8. Read the disclaimer and click Got it to acknowledge the usage of generative AI.
9. Start the conversation with the patient to capture the patient's response for each question.
    
    AI listens and transcribes the conversation in the background.
10. When the conversation is over, click ![Icon to stop ambient listening](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/ambient_listening_completion.png).
11. Review the generated transcript and click ![Icon to apply AI-generated responses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/ambient_listening_accept.png).
    
    The responses from the conversation are automatically populated for the respective questions.
12. If there's a mismatch between the AI-generated response and the current response already available for a question, the Review window appears. Review both responses and select the most appropriate one.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The Review window appears for each question that has mismatching responses and you need to select the right response every time.
13. When you are done reviewing the assessment responses, click **Submit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can also save these assessments and resume them later. For more information, see [Complete Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_complete_assessments.htm&language=en_US&type=5).