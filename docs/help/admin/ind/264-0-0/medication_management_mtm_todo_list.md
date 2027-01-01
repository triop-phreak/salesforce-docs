---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3801ab60767820e7a7bf95f1b5f8cd5e75fd4eb6a1ca8987f1cc7cf34e6de285
title: Assign To-Do Lists to Address Patient Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_management_mtm_todo_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_management_mtm_todo_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9119c3b51134ad626b60defd1096b46fbaafd36cab2d2a788e1968f08d27e76b
description: Partnering with patients and helping them play an active role in their healthcare is essential in comprehensive medication reviews. By identifying a patient’s issues and assigning patient-specific action items, you can help to mitigate the issue, enhance patient self-care, and improve patient satisfaction.
products:
  - Health
release: "264"
---
# Assign To-Do Lists to Address Patient Issues

Partnering with patients and helping them play an active role in their healthcare is essential in comprehensive medication reviews. By identifying a patient’s issues and assigning patient-specific action items, you can help to mitigate the issue, enhance patient self-care, and improve patient satisfaction.

### Required Editions

But, we know that it’s tedious to manually create an action plan during a review. That’s why we’ve integrated Medication Therapy Management with Care Plans to give you predefined tasks for every issue. You can also add tasks to provide customized care and meet the individual needs of your patients.

During a medication therapy review, use a to-do list to record your conversation with the patient, highlighting the issues that you discussed and action items that you recommend. These details are shared with the patient as part of the comprehensive medication review summary document.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158996e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158996e72 ">To assign to-do lists</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158996e72 ">
              <ul>
                <li>Create, Read, and Update permissions on the following objects:<ul>
                    <li>Account</li>
                    <li>Medication Therapy Review</li>
                    <li>Medication Therapy Statement Review</li>
                    <li>Medication Therapy Statement Review Issue</li>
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

1. On a patient’s Person Account record, go to the To-do List subtab under the Comprehensive Medication Review tab.
2. Click **New To-do List**.
3. Enter a brief description of the issue that you discussed with the patient and select the issue.
    
    The Recommended Tasks section lists predefined tasks.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Your admin enables the To-do Lists setting and the associated objects, and configures care plan templates for each issue with the necessary predefined tasks. Reach out to your admin if you don’t find the required issue or if you face errors.
4. In the Additional Tasks section, add any extra tasks that will help the patient.
5. Select one or more active medications that are related to the issue.
6. Save your changes.

You can see that a to-do list is now added to your patient’s medication therapy review record. You have the flexibility to add or update the tasks and their priority at a later time.