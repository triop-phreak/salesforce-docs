---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57ce49c01e6638103119fb3406f27345ce44f2e17466e688ba8cd772938b631
title: Conduct a Medication Therapy Review For Your Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_management_conduct_medication_therapy_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_management_conduct_medication_therapy_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55e49396f2057990dd020e835a7c155149d05c7f25fa594a643dd8fc2ffa4f7e
description: Work together with your patients to improve their knowledge about their active medications and empower them to take ownership of their health with medication therapy reviews. You can conduct either a comprehensive or targeted medication review for your patient.
products:
  - Health
release: "264"
---
# Conduct a Medication Therapy Review For Your Patients

Work together with your patients to improve their knowledge about their active medications and empower them to take ownership of their health with medication therapy reviews. You can conduct either a comprehensive or targeted medication review for your patient.

### Required Editions

The Medication Therapy Management program provides utmost consideration to patients who are cognitively impaired. Reviews of such patients must be conducted in the presence of their surrogate decision maker, or authorized representative. The Start Medication Therapy Review flow streamlines the entire review initiation process by determining your patient’s cognitive status and listing the health conditions causing the impairment. With these details handy, you can focus on your patient’s medication reviews, clinical issues, and to-do lists. The review also includes validations to ensure that you evaluate all medications before completing a comprehensive medication review.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and the Medication Management Add-On license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90550e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90550e69 ">To conduct a medication therapy review</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90550e69 ">
              <ul>
                <li>Create, Read, and Update permissions on the following objects:<ul>
                    <li>Account</li>
                    <li>Medication Therapy Review</li>
                    <li>Medication Therapy Statement Review</li>
                    <li>Medication Therapy Statement Review Issue</li>
                    <li>Clinical Detected Issue</li>
                    <li>Clinical Detected Issue Detail</li>
                    <li>Care Plan</li>
                    <li>Care Plan Activity</li>
                    <li>Care Plan Template</li>
                    <li>Action Plan Template</li>
                    <li>Action Plan Template Assignment</li>
                    <li>Medication Statement</li>
                    <li>Medication Statement Detail</li>
                    <li>Medication Request</li>
                    <li>Medication Dispense</li>
                    <li>Patient Medication Dosage</li>
                  </ul>
                </li>

                <li>Run Flows</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the patient’s Person Account record, click **Comprehensive Medication Review** or **Targeted Medication Review** on Patient Medication Manager.
    
    If you don’t see the Patient Medication Manager component, ask your admin to configure it for your org.
2. Click **Start New Review**. The New Medication Therapy Review window indicates if the patient is cognitively impaired. You also see the health conditions that caused the impairment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can’t start a comprehensive medication review if another one is already in progress. However, with targeted medication reviews, you can perform multiple reviews at the same time.
3. Click **Next** and provide the following information:
    1. Indicate whether the surrogate decision maker is present in the review call. Select the surrogate name, location, and type.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
        
        Important If a patient is cognitively impaired, it’s mandatory to provide the surrogate details.
    2. Indicate whether the patient is in a long-term care facility during the review.
    3. For a targeted medication review, select the review type and subtype.
4. Save your changes.
    
    The medication therapy review moves to In Progress status. The timestamp and user details are tracked for future reference and audit purposes.
5. Review your patient’s medications.
6. Add clinical issues and to-do lists for your patient, as necessary.
7. After completing your review, click **Mark as Complete**. The review status moves to Completed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can’t complete a comprehensive medication review if there are medications that are pending review.

For a comprehensive medication review, generate the summary document and share it with the patient and the surrogate decision maker. If you aren’t sure how to generate the document, reach out to your admin for help. Your admin sets up the document generation configurations based on the individual requirements of your organization.

- **[Review Your Patient’s Active Medications](https://help.salesforce.com/s/articleView?id=ind.medication_management_mtm_review_medications.htm&release=264.0.0&type=5)**  
    Review and verify the safety of all of your patient’s active medications to help improve health outcomes. Help your patients understand their medications better and address any of their concerns during the medication therapy review.
- **[Detect Clinical Issues with Patient’s Medications](https://help.salesforce.com/s/articleView?id=ind.medication_management_mtm_clinical_issues.htm&release=264.0.0&type=5)**  
    Proactively prevent medication-related adverse events and enhance patient safety by identifying any actual or potential clinical issues with your patient’s medications or treatment. When you detect clinical issues, such as incorrect dosage or treatment frequency, inform your patients and help them understand their medications and treatment better.
- **[Assign To-Do Lists to Address Patient Issues](https://help.salesforce.com/s/articleView?id=ind.medication_management_mtm_todo_list.htm&release=264.0.0&type=5)**  
    Partnering with patients and helping them play an active role in their healthcare is essential in comprehensive medication reviews. By identifying a patient’s issues and assigning patient-specific action items, you can help to mitigate the issue, enhance patient self-care, and improve patient satisfaction.