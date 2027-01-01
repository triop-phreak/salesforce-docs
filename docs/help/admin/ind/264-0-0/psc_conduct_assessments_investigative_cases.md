---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 123f122960b63707545f5212185787127b10af46dee9a59045b4d4c911205599
title: Conduct Assessments for Investigative Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_conduct_assessments_investigative_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_conduct_assessments_investigative_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20bb55c63f649bdf413eb028e794faeca76c8433ff5a115fd0a94ccbe1af58c0
description: Equip incident managers to perform preliminary assessments, and investigators and caseworkers with a predefined questionnaire to proceed with a case or risk assessment. For example, an investigator can use the checklist-style assessment to ensure that all required preliminary checks on an investigative case are completed.
products:
  - Public Sector
release: "264"
---
# Conduct Assessments for Investigative Cases

Equip incident managers to perform preliminary assessments, and investigators and caseworkers with a predefined questionnaire to proceed with a case or risk assessment. For example, an investigator can use the checklist-style assessment to ensure that all required preliminary checks on an investigative case are completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51594e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">To conduct a Dynamic Assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">
              <p>Dynamic Assessment Access permission set</p>
              <p>AND</p>
              <p>Action Plans permission set</p>
              <p>AND</p>
              <p>Industries Assessment permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">To access investigative case related objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">Investigative Case Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">To access inspection-related objects and features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">
              <p>Public Sector Access OR Public Sector Field Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read and Edit access to the Response and Response Context fields on the Regulatory Code
                Violation object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">To conduct a visit-based Dynamic Assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51594e60 ">Industries Visit</td>

          </tr>
        </tbody>
      </table>

Make sure that the case manager has provided you with an action plan that contains assessment tasks for conducting the assessment. See [Create an action plan](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_dynamic_assessment.htm&type=5&language=en_US).

1. In the Public Sector: Investigative Case Management app, click the app navigation menu and select **Cases**.
2. Select a case.
3. In the Assessments tab, click the task that you want to perform.
4. Answer the questions in the task.
5. To advance through all the questions until the assessment is complete, click **Next**.
    
    When you finish a task, click **Mark as Complete**.
6. To see responses to assessment questions, from the App Launcher, find and select **Assessments**.
7. Select an assessment.
8. Click **Related** and select an assessment question response.