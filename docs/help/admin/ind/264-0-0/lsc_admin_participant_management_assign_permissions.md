---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464c775abbca3b736a803c425d486fd918e7675f3a1dd52f5846e8420c79934c
title: Assign Permission Sets for Participant Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 324f73fc345dc2affbb92a930f7b50579ffdf17e9f5a4f5a385b4e9638053465
description: "Participant Management offers five permission sets: Clinical Trial Manager, Clinical Trial Coordinator, Clinical Trial Participant, Clinical Trial Guest, and Clinical Trial Site Coordinator in Experience Cloud. Assign the necessary permission sets to users according to their roles."
products:
  - Life Sciences
release: "264"
---
# Assign Permission Sets for Participant Management Users

Participant Management offers five permission sets: Clinical Trial Manager, Clinical Trial Coordinator, Clinical Trial Participant, Clinical Trial Guest, and Clinical Trial Site Coordinator in Experience Cloud. Assign the necessary permission sets to users according to their roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136448e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e66 ">To assign permission sets and permission set licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e66 ">Modify All Data and Privacy Center</td>

          </tr>
        </tbody>
      </table>

Here’s the list of permission sets required to access various features of Participant Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Permissions">
        <caption>Permissions</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136448e103">User</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136448e106">Permission Sets Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e103 ">Administrator</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e106 ">
              <p>Actionable Segmentation</p>
              <p>Clinical Trial Manager</p>
              <p>Criteria-Based Search and Filter</p>
              <p>Data Pipelines Base User</p>
              <p>Health Cloud Starter</p>
              <p>Omnistudio Admin</p>
              <p>Omnistudio User (OmniStudioExecution)</p>
              <p>Omnistudio User (OmniStudioUser)</p>
              <p>Prompt Template Manager</p>
              <p>Prompt Template User</p>
              <p>Query for Datapipelines User</p>
              <p style="margin-bottom:0;">Use Data Processing Engine</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e103 ">Trial Manager</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e106 ">
              <p>Actionable Segmentation</p>
              <p>Clinical Trial Manager</p>
              <p>Data Pipelines Base User</p>
              <p>Health Cloud Starter</p>
              <p>Omnistudio Admin</p>
              <p>Omnistudio User</p>
              <p>Prompt Template Manager</p>
              <p>Prompt Template User</p>
              <p>Query for Datapipelines User</p>
              <p style="margin-bottom:0;">Criteria-Based Search and Filter</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e103 ">Trial Coordinator</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e106 ">
              <p>Omnistudio User</p>
              <p>Prompt Template User</p>
              <p>Health Cloud Starter</p>
              <p style="margin-bottom:0;">Clinical Trial Coordinator</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e103 ">Trial Participant</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e106 ">
              <p style="margin-bottom:0;">Clinical Trial Participant</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e103 ">Trial Coordinator Experience Cloud</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e106 ">Clinical Trial Site Coordinator in Experience Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e103 ">Trial Guest</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d136448e106 ">Clinical Trial Guest</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**. .
2. Click the user who you want to assign the permission set license to.
3. In the Permission Set License Assignments related list, click **Edit Assignments**.
4. Select the required permission sets to assign depending on the user role.
5. Save your changes.

#### See Also

- [Participant Management Data Model and Permissions](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_data_model.htm&release=264.0.0&type=5 "Participant Management uses a data model that’s FHIR R4 and USCDI-aligned to store its data and make it interoperable.")