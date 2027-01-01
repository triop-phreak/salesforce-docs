---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc1dea91ff0379eb3e5da6149b8e2052ab559267a0cd50b99f5acc8cb4af6c74
title: Configure Access to Patient Support Programs Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_services_program_analytics_data_cloud_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_program_analytics_data_cloud_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0678cbd00e40fbecb4bb3f27dbfff453bdbcf26586a5a7a72914b60bfe23075c
description: Assign permissions to view and manage Patient Support Programs Analytics.
products:
  - Life Sciences
release: "264"
---
# Configure Access to Patient Support Programs Analytics

Assign permissions to view and manage Patient Support Programs Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226965e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226965e68 ">To ingest objects and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226965e68 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p>View All Records and Read permission on the object being ingested.</p>
              <p>AND</p>
              <p>Data Cloud Salesforce Connector</p>
              <p>AND</p>
              <p>Clinical Trial Manager</p>
              <p>AND</p>
              <p>Health Cloud Starter (for Life Sciences Cloud)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Commercial Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

In your Salesforce org, assign Read and View All permissions to the Data Cloud Salesforce Connector permission set to ingest data from different patient support programs of Life Sciences Cloud.

1. Assign the Data Cloud User, Clinical Trial Manager, and Tableau Next Admin permission sets to your program leads and patient services reps.
2. Enable Discovery Framework.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on Discovery Framework, and Enhanced Questions.
3. Enable Surveys.
    1. From Setup, in the Quick Find box, enter Survey, and then select **Survey Settings**.
    2. Turn on Surveys.
4. Enable Site Management.
    1. From Setup, in the Quick Find box, enter Site Management, and then select **Site Management Settings**.
    2. Turn on Site Management.
5. Enable Participant Management, Adverse Events, and Research Study Randomization.
    1. From Setup, in the Quick Find box, enter Participant Management, and then select **Participant Management Settings**.
    2. Turn on Participant Recruitment and Enrollment, Adverse Events, and Research Study Randomization.
6. To ingest Life Sciences Cloud data, update the system settings of Data Cloud Salesforce Connector permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Select **Data Cloud Salesforce Connector**.
    3. To update the system settings to ingest Life Sciences Cloud data, select **System Permissions**.
    4. Click **Edit**.
    5. Enable access to the these system permissions - Access PSP Financial Assistance, Manage Patient Program Outcomes, Gives users access to verify and reverify pharmacy benefits, Manage Site Management, Discovery Framework Platform User, and Design and run clinical trials.
7. Save your changes.

#### See Also

- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [_Salesforce Help_: Discovery Framework and Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&language=en_US)
- [_Salesforce Help_: Site Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management.htm&language=en_US)
- [_Salesforce Help_: Surveys](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_survey_overview.htm&language=en_US)
- [_Salesforce Help_: Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management.htm&language=en_US)