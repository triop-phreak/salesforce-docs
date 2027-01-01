---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fafbc5aeadeb692cd2cd31536214ce38dd5ab7b89cf68f48f2ed71b02766595a
title: Create Contract Line Outcomes for Outcome-Based Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_obc_create_contract_line_outcomes.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_obc_create_contract_line_outcomes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36b84adb2fe58dbea5fc28118f6242461790765bd42aefae3c8cad4b670d4904
description: Create and monitor contract line outcomes for Outcome-Based Contracts to easily evaluate the compliance of service contracts.
products:
  - Field Service
release: "264"
---
# Create Contract Line Outcomes for Outcome-Based Contracts

Create and monitor contract line outcomes for Outcome-Based Contracts to easily evaluate the compliance of service contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110475e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">To create contract line outcomes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">Create on Contract Line Outcome</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">To edit contract line outcomes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">Edit on Contract Line Outcome</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">To delete contract line outcomes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">Delete on Contract Line Outcome</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">To view contract line outcomes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">View on Contract Line Outcome</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">To view contract line outcome data records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">View on Contract Line Outcome</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">To delete contract line outcome data records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110475e72 ">Delete on Contract Line Outcome</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Contract Line Outcomes**.
2. Click **New**.
3. Enter a name and a description.
4. Select the contract line item associated with the contract line outcome.
5. Select the data capturing duration. Then, select the capture frequency and the calculation method. Data capturing runs according to the frequency and calculation method you select.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note
    
    - The contract line outcome’s start date can’t be before the contract line item’s start date or after the contract line item’s end date.
    - The contract line outcome’s start date must be in the present or in the future.
    - The contract line outcome’s end date can’t be on or after the contract line item’s end date.
6. Select a recordset filter criteria. The recordset filter criteria allows you to define the criteria to evaluate contract compliance.
7. Save the contract line outcome.
8. In the Contract Line Outcomes list view, you can edit or delete a contract line outcome.
    
    You can edit these fields only if the contract line outcome’s start date hasn’t passed and if no contract line outcome data records are associated with it.
    
    - Recordset Filter Criteria
    - Start Date
    - End Date
    - Capture Frequency
    - Calculation Method
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Deleting a contract line outcome deletes all the contract line outcome data records associated with it.

You can view the details of a contract line outcome to check the compliance of your service contract. The contract line outcome’s automated process performs data capturing according to the criteria, frequency, and calculation method that you define. It then evaluates the compliance of the service contract. The Compliance Status field indicates whether the contract is compliant. After data capturing is complete, the next data capture date is shown according to the capture frequency that you define.

Contract line outcome data records are created as part of the contract line outcome’s automated process of data capturing. These records include the captured data information and the calculation value for a specific data capture run on a specific date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note You can delete a contract line outcome data record only if the associated contract line outcome’s end date has passed.