---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1af69a9c78882fa2884dfc524ea9d08432fac5db84b9285f88a514ec8d39df6
title: Set Up Workflow Actions for Medical Inquiry Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_workflow_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_workflow_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2ea5885cba6c3b901dbb0f989ae7d0e39c872fe5f54b265e0dfa5347c188a1
description: Define relevant workflow actions for tasks that users must perform in the medical inquiry process, such as inquiry submission, assignment, and more. With the help of workflow actions, you can show contextual action buttons on the Inquiry record detail page depending on the current stage of the inquiry workflow. For example, the Submit button appears when the inquiry is ready to be submitted by the sales representative.
products:
  - Life Sciences
release: "264"
---
# Set Up Workflow Actions for Medical Inquiry Management

Define relevant workflow actions for tasks that users must perform in the medical inquiry process, such as inquiry submission, assignment, and more. With the help of workflow actions, you can show contextual action buttons on the Inquiry record detail page depending on the current stage of the inquiry workflow. For example, the Submit button appears when the inquiry is ready to be submitted by the sales representative.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198151e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198151e64 ">To set up workflow actions: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198151e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: Create a compliance statement definition record. Select Statement Type as Disclaimer and Module Type as Medical Inquiry. Add the disclaimer text in Statement Text.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Workflow Actions**.
3. On the Workflow Actions page, click **New** and select **Update Record**.
4. Create action buttons for submission, assignment, and response using these details.
    
       
    |   | Submission Action | Assignment Action | Response Action |
    | --- | --- | --- | --- |
    | Action Name | Submit Medical Inquiry | Assign Medical Inquiry | Respond to Medical Inquiry |
    | Button Label | Submit | Assign to Me | Move Status to Responded |
    | Object | Inquiry | Inquiry | Inquiry |
    | Field | Case ID | Case ID | Case ID |
    | Parent Record Field | Status | Status | Status |
    | New Field Value | Submitted | Assigned | Responded |
    | Parameters | None | None | None |
5. Save your changes.
6. On the Workflow Actions page, click **New** and select **Open Component**.
7. Create component actions for signature, response preference, and response using these details.
    
       
    |   | Signature Action | Response Preference Action | Response Action |
    | --- | --- | --- | --- |
    | Action Name | Add Signature | Add Response Preference | Add Response |
    | Button Label | Add Signature | Add Response Preference | Add Response |
    | Object | Inquiry | Inquiry | Inquiry |
    | Component Name | lsc4ce:InquirySignatureModal | lsc4ce:responsePreferenceSelector | lsc4ce:inquiryAnswerModal |
    | Component Parameters | "status":"Signed","isTopicEnabled":true, "disclaimerText":"Disclaimer Text " | None | None |
8. Save your changes.
9. Click **Deploy**.
    
    The actions are active, and you can add them to a workflow path.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)