---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a966a4d1f272a5b671400b02bc0b69eb5aa71a44de7f0b37e9e0afe5af951a5
title: Use Agentforce for Pharmacy Benefits Reverification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_use_pharmacy_benefits_reverification_using_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_use_pharmacy_benefits_reverification_using_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11e0ce1bb50fd5db3b825620747250fbaa1bb4278fb82a72825f14ffb5bb6f9b
description: Accelerate pharmacy benefits reverification by automating the process of updating patient data. Update patient details with a single click. Ensure data accuracy and reduce manual effort by using Agentforce to draft and send emails that include a secure assessment link for patients to verify and provide their updated personal, drug, pharmacy, healthcare provider, and insurance details.
products:
  - Life Sciences
release: "264"
---
# Use Agentforce for Pharmacy Benefits Reverification

Accelerate pharmacy benefits reverification by automating the process of updating patient data. Update patient details with a single click. Ensure data accuracy and reduce manual effort by using Agentforce to draft and send emails that include a secure assessment link for patients to verify and provide their updated personal, drug, pharmacy, healthcare provider, and insurance details.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210690e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210690e68 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210690e68 ">
              <p style="margin-bottom:0;">Access Patient Support Programs using Einstein</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210690e68 ">To manage pharmacy benefits reverification requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210690e68 ">
              <p>Manage Pharmacy Benefits Verification</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Patient Support Programs as a Case Agent</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up Agentforce for Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_agentforce_setup.htm&release=264.0.0&type=5 "Set up Agentforce for Pharmacy Benefits Reverification to get access to the powerful generative AI features."). Make sure that the program lead has assigned the pending care benefit verification requests to you. See [Use Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_use_pharmacy_benefits_reverification.htm&language=en_US).

1. Select a care benefit verify request record from the assigned list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note To initiate the data updates for pharmacy benefits reverification, each care benefit verification request record must have a Pending status and the related care benefit verification request field must be populated.
2. To draft the benefits reverification email, click the **Draft Benefits Reverification Email** agent quick action or pass any recommended utterance on the Agentforce window.
    
    You can also click the **Draft Benefits Reverification Email** recommended action on the Agentforce window.
3. To copy the email content, click **Copy Draft**. To paste the email draft on the email window, select **Send Email** from the dropdown next to Copy Draft.
4. Verify the recipients details on the email window, and click **Send** to send the email to the patient.
5. Update the care benefit verify request status to Pending Confirmation.
6. To summarize the response from the patient, click **Summarize Patient Response**, or pass any recommended utterance.
    
    After the patient responds to the assessment, the care benefit verify request status is automatically updated to Received Confirmation.
7. Verify the patient's responses. You can update the details with just a click of **Update Details** button.
    
    After the patient details are updated, the care benefit verify request status is automatically updated to Ready for Verification.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When you update patient details, ensure that you don't pass any update details related utterances.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important
    
    The Update Details button isn't shown when there's any change to the patient's insurance details. To update the patient details, a PSP rep can manually create insurance and care benefit verification request records.

Initiate a manual or electronic verification request for benefits verification.

#### See Also

- [_Salesforce Help_: Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification.htm&language=en_US)
- [_Salesforce Help_: Use Pharmacy Benefits Reverification](https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_use_pharmacy_benefits_reverification.htm&language=en_US)