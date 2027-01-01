---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be4f3c001f1f3e2107f832b2636cdb839d4546e855eed245a75a904253a28555
title: Set Up Candidate Matching Using Data Processing Engine and Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_candidate_matching_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_candidate_matching_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3455fae0f596189656104857bd8904e4495b8b0e1f51ea450dde1e462f319a42
description: Help users in setting up the Participant Management’s Candidate Matching feature by using data processing engine and actionable lists. This approach helps them filter out candidates based on some basic criteria that are needed to match candidates to clinical trials.
products:
  - Life Sciences
release: "264"
---
# Set Up Candidate Matching Using Data Processing Engine and Actionable Lists

Help users in setting up the Participant Management’s Candidate Matching feature by using data processing engine and actionable lists. This approach helps them filter out candidates based on some basic criteria that are needed to match candidates to clinical trials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195325e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">To manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">Clinical Trial Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">To initiate Einstein Candidate Matching:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">Clinical Trial Coordinator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">Data Pipelines Base User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">To run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">To enable Actionable Segmentation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195325e66 ">
              <p>Actionable Segmentation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite: Complete the data setup for these objects by creating records from the object’s homepage for Accounts, Care Programs, Care Program Eligibility Rules, Research Studies, Research Study Candidates, and Clinical Data Model objects.

1. Clone the built-in **Prepare Candidate Details for Participant Management** data processing engine definition.
    
    If your users want to implement the Candidate Matching feature without Einstein capabilities, you can use this data processing engine definition and create an actionable list definition. To learn more about the data processing engine, see [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US).
    
    1. From Setup, enter Data Processing Engine, and select it.
    2. Click **Prepare Candidate Details for Participant Management**.
    3. In the Data Processing Engine builder, click **Save As**.
    4. Enter a name, as needed, and click **Save**.
    5. Activate the Data Processing Engine.
    6. Run the definition.
2. Create an actionable list definition.
    1. From Setup, enter Actionable Segmentation Settings, and select it.
    2. Click **Use Existing Data Processing Engine**, and enter a name.
    3. In the Object field, select an object from the dropdown.
    4. Select the Data the Processing Engine definition, and click **Save**.
    5. In the list of definitions, find the one that you created, and click **Add Columns**.
    6. Select the fields in the Available Fields section and add them to the Selected Fields section, and then click **Save**.
    7. Similarly, click **Add Statuses** in the List Member Status Count field.
    8. Enter the status value, and click **Save**.
    9. Click **Activate** and then click **OK**.
3. Create an actionable list.
    1. From the App launcher, find and select **Actionable Lists**.
    2. Click **New**, and enter a name of the actionable list.
    3. Select the list definition that you created and activated earlier, and click **Next**.
    4. Click **Add Filter**, you can add the values based on what you want to filter out.
    5. Click **Apply**.
    6. Click **Review and Save**.
4. Create a bulk action configuration on Accounts.
    
    For more information, see [Create Bulk Action Configurations](https://help.salesforce.com/s/articleView?id=ind.create_bulk_action_configurations.htm&type=5&language=en_US). With this configuration, your users can access and initiate Evaluate Candidates quick action from actionable lists.
5. Create a version of **Get Account Records from Actionable List Members** flow.
    1. From Setup, in the Quick Find box, enter Flows, and select it.
    2. Find and select the **Evaluate Members for Research Study** flow.
    3. Click **Save As New Flow**, and enter a label.
    4. If necessary, add a description.
    5. Save your changes.
    6. Activate your flow.