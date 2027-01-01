---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274115ecdf7d3b889528ffd5fb7237e3b91880b990addf80fc5ffd6d2c64703f
title: Generate Course Offering Participant Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_generate_course_offering_participant_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_course_offering_participant_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76ca478747ad4c6e6a6a93f2394107032e080b03416f04eedeffb0a17e63b30a
description: Get a quick summary of a student's attendance, grades, and participation in a specific course. Einstein Academic Insights generates the summary on the course offering participant record, so advisors can spot students who need support and follow up sooner.
products:
  - Education
release: "264"
---
# Generate Course Offering Participant Insights

Get a quick summary of a student's attendance, grades, and participation in a specific course. Einstein Academic Insights generates the summary on the course offering participant record, so advisors can spot students who need support and follow up sooner.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with with these enabled licenses and add-ons:
              </p>
              <ul>
                <li>Education Cloud license</li>

                <li>Agentforce for Education add-on license</li>

                <li>Data 360 as part of an Agentforce add-on or as a standalone license</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160920e89">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160920e92">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d160920e89 ">To generate course offering participant insights:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d160920e92 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p><samp class="parmname">Data 360</samp> User</p>
              <p>AND</p>
              <p>Einstein Copilot for Salesforce User </p>
              <p>AND</p>
              <p>Einstein for Education Cloud Access</p>
              <p>AND</p>
              <p>Einstein for Service Innovations</p>
              <p>AND</p>
              <p>Omnistudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Course Offering Participants**.
2. Click any course offering participant record.
3. Go to the Einstein Summary component.
4. To accept the disclaimer and proceed, click **Got It**.
    
    Einstein analyzes and generates the insights.
5. To regenerate the insights, click **Generate**.
6. If needed, edit or copy the insights.
7. Save your changes.
    
    The insights are saved as a summary related to the course offering participant.