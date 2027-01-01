---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d5f1dfa904c5dce8fac07c53c4d273e60b34ba80e5b8208224db664efe5a10d
title: Identify Faculty Slack Users for Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_identify_faculty_slack_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_identify_faculty_slack_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1be70a684908c164b18d03513b1cb4630453cbe06360cb78f1041bad369ac773
description: "Several Slack for Education flows reference the EDU Course Operations: Get Faculty Slack User in a subflow element. Modify this flow to make sure that related agent actions accurately identify a faculty Slack user based on their employee record."
products:
  - Education
release: "264"
---
# Identify Faculty Slack Users for Agent Actions

Several Slack for Education flows reference the EDU Course Operations: Get Faculty Slack User in a subflow element. Modify this flow to make sure that related agent actions accurately identify a faculty Slack user based on their employee record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119118e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119118e71 ">To turn on Advanced Academic Operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119118e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119118e71 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119118e71 ">
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start:

- [Turn on Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US&type=5)
- [Turn on Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.")
- [Create employee records for faculty](https://help.salesforce.com/s/articleView?id=sfdo.ec_prep_org_for_course_operations_agent.htm&release=264.0.0&type=5 "Provide agent actions with the required data. Define at-risk criteria, supply data for course offering participant insights, create an advising record type for cases, and create employee records for faculty members.")

To make sure that the flow maps a faculty Slack user to their employee record accurately, modify the Get Employee Record element. Based on your business needs, you can determine the fields and logic that the element uses to locate the correct employee record.

1. From Setup, find and select **Flows**.
2. Select **EDU Course Operations: Get Faculty Slack User**.
3. Click **Save as New Flow**.
4. For the Get Employee Record element, apply filters that meet your criteria for identifying the correct faculty employee record.
    
    The example shows a custom condition logic, which presents one approach to configure the condition requirements.
5. Save and activate the flow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_example.png)

Example

Apply a custom condition logic to make sure that the flow finds the correct employee record.

1. Click **Get Employee Record**.
2. Under Filter Employee Records, for Condition Requirements, select **Custom Condition Logic is Met.**
3. For Condition Logic, enter (1 AND 8) OR (1 AND 2 AND 3 AND 4 AND 5 AND 6 AND 7).
    
    | CONDITION | FIELD | OPERATOR | VALUE |
    | --- | --- | --- | --- |
    | 1 | Contact ID | Equals | contactId |
    | 2 | Employee Status | Equals | employeeStatus |
    | 3 | Employee Type | Equals | employeeType |
    | 4 | Employment Type | Equals | employmentType |
    | 5 | Employee Number | Equals | employeeNumber |
    | 6 | Status Start Date | Equals | statusStartDate |
    | 7 | Status End Date | Equals | statusEndDate |
    | 8 | Status End Date | Is Null | statusEndDate |