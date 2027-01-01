---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54c1c479f6bc1768162dcd21b29ef7aebff1ce98d3892b009d444b052ed65065
title: Generate Benefits Reverification Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_use_pharmacy_benefits_reverification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_use_pharmacy_benefits_reverification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db3c9a7fac604159b6c3d582f5e10c05b12d79c3a8850bd8497695d9e569204b
description: Program leads can use a screen flow to initiate a pharmacy benefits reverification request. The flow collects important reverification information and generates a list of new benefits verification records. Patient services reps can use the shared list or the records assigned to them to reverify the pharmacy benefits of care program enrollees.
products:
  - Life Sciences
release: "264"
---
# Generate Benefits Reverification Requests

Program leads can use a screen flow to initiate a pharmacy benefits reverification request. The flow collects important reverification information and generates a list of new benefits verification records. Patient services reps can use the shared list or the records assigned to them to reverify the pharmacy benefits of care program enrollees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58389e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58389e66 ">To use flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58389e66 ">
              <p>Run Flows user permission</p>
              <p>AND</p>
              <p>Manage Flow user permission</p>
              <p>AND</p>
              <p>Customize Application user permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data user permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58389e66 ">To use data processing engines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58389e66 ">Data Pipelines Base User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58389e66 ">To manage pharmacy benefits reverification requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58389e66 ">
              <p>Manage Pharmacy Benefits Verification permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Patient Support Programs as a Program Lead permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. As a program lead, to run the Initiate Benefit Reverification screen flow, use the Reverify Pharmacy Benefits action on the care program record.
2. Add the required data and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If the selected end date is today, only the records that existed before today’s date are processed.
    
    A notification appears to indicate that the pharmacy benefits reverification request is complete.
3. Manage new care benefit verify request records.
    
    The records that are ready to reverify have a Pending status.
    
    1. As a program lead, to send the records to patient services reps for processing, share a list view of the pending records or assign pending requests directly to patient services reps.
    2. As a patient services rep, access the shared list or the pending records assigned to you. Then open a care program enrollee record and click the Benefits Verification tab. To adjust coverage benefits, in the Benefit Summary section, click the **Edit Benefits** action and then edit the coverage benefits.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If the screen flow doesn’t create the care benefit verify request records you expect based on the date range you specify, extend the end date of the date range by 1 or 2 days. For example, instead of specifying January 10 as the end date, specify January 11 or January 12.
    
    If issues such as network connectivity prevent the pharmacy benefits reverification request from being completed, the new records show an Error status. To fix these records, change the status from Error to Copy. This triggers the Copy Care Benefit Verify Request Fields flow, which creates required records and updates the Authorized Prescription, Original Prescription, and Coverage Benefit fields in the new records.