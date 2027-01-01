---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aa636cf2eadc3d86db5b1093e0aac3c2929aa6a42a481818b4761f2a7d37cd8
title: Generate Academic Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_generate_academic_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_academic_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f2a6a8fd0f865d3c09078f2b6f7be6a988b57036e10e1f8b2b6d692cb1ef08d
description: Use Einstein Academic Insights in Education Cloud to generate enrollment, profile, program, and record alert information on a student.
products:
  - Education
release: "264"
---
# Generate Academic Insights

Use Einstein Academic Insights in Education Cloud to generate enrollment, profile, program, and record alert information on a student.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed">
        <caption>Editions Needed</caption>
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
                <strong>Developer</strong> with these enabled licenses and add-ons:
              </p>
              <ul>
                <li>Education Cloud license</li>

                <li>Agentforce for Education add-on license</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29445e86">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29445e89">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d29445e86 ">To generate academic and current term insights:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d29445e89 ">
              <p>Education Cloud Full Access</p>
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note **Data 360** can be used when generating academic insights, but it isn’t required. You need Data 360 as part of an Einstein add-on or as a standalone license. Users also need the Data 360 User permission set.

1. From the App Launcher, find and select **Cases**.
2. Click any case record.
3. Generate academic insights using Einstein.
    1. Go to the Engagement Panel component configured for academic insights.
    2. To accept the disclaimer and proceed, click **Got It**.
        
        Einstein analyzes and generates the insights.
    3. To regenerate the insights, click **Generate**.
    4. If needed, edit or copy the insights.

SEE ALSO:

- [Set Up Einstein Academic Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_einstein_academic_insights.htm&release=264.0.0&type=5 "Enable the required org preferences and configure the components to use Einstein Academic Insights.")
- [Generate Current Term Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_current_term_insights.htm&release=264.0.0&type=5 "Use Einstein Academic Insights to generate the current term insights on a student.")
- [Generate Course Offering Participant Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_course_offering_participant_insights.htm&release=264.0.0&type=5 "Get a quick summary of a student's attendance, grades, and participation in a specific course. Einstein Academic Insights generates the summary on the course offering participant record, so advisors can spot students who need support and follow up sooner.")