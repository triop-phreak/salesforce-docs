---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50099b2caeb219882ded348006955058a802b4bc5edd3099a1163dd575322c5c
title: Einstein Academic Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_einstein_academic_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_einstein_academic_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea24a80709d8de71b27ee8ccfeb1d3dd460c474e0c66edfcfd26bd98b7a9e326
description: Einstein Academic Insights in Education Cloud uses generative AI to summarize a student’s academic progress, current-term performance, attendance, and course participation. Advisors use these insights to identify students who need support and help them meet their academic goals.
products:
  - Education
release: "264"
---
# Einstein Academic Insights

Einstein Academic Insights in Education Cloud uses generative AI to summarize a student’s academic progress, current-term performance, attendance, and course participation. Advisors use these insights to identify students who need support and help them meet their academic goals.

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

              <li><samp class="parmname">Data 360</samp> as part of an Einstein add-on or as a
                standalone license<p><span>Data 360</span> is required for generating
                  current term and course offering participant insights, and for generating
                  academic insights by using data from <span>Data 360</span>.</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Select an Insight Type

Use Einstein Academic Insights to get student insights, including details of their academic, current term, course offering participant, attendance, and course participation details. Advisors can use these insights to assist students who need support and help them meet their academic goals.

You can generate these insights for a student:

- [Academic Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_academic_insights.htm&release=264.0.0&type=5 "Use Einstein Academic Insights in Education Cloud to generate enrollment, profile, program, and record alert information on a student.") provides enrollment, profile, program, and record alert information.
- [Current Term Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_current_term_insights.htm&release=264.0.0&type=5 "Use Einstein Academic Insights to generate the current term insights on a student.") provides attendance, enrollment, and grade information for the current term.
- [Course Offering Participant Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_course_offering_participant_insights.htm&release=264.0.0&type=5 "Get a quick summary of a student's attendance, grades, and participation in a specific course. Einstein Academic Insights generates the summary on the course offering participant record, so advisors can spot students who need support and follow up sooner.") provides attendance, grade, and participation information for a specific course offering.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important Features powered by Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for how the outcomes of Agents and other AI features are applied to your organization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Einstein Academic Insights uses Einstein Generative AI and consumes Einstein Requests. Einstein Generative AI Features are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See Salesforce Trust and Compliance Documentation for more information.

## Einstein Academic Insights Resources and Grounding Data

Einstein Academic Insights uses these resources in Education Cloud:

Education Cloud Resources for Einstein Academic Insights   
| Resource Name | Resource Type | Description |
| --- | --- | --- |
| Generate Academic Insights | Prompt Template | A standard prompt template (engagement visualization type) that generates academic insights. |
| Generate Current Term Insights | Prompt Template | A standard prompt template (engagement visualization type) that generates insights on the current academic term. |
| Generate Course Offering Participant Insights | Prompt Template | Standard prompt template (field generation type) that generates insights on a course offering participant. |
| Get Calculated Insights Data | Invocable Action | REST API action that gets the required data based on the prompt type. |

The grounding data sources for the prompt templates are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Grounding Data Sources for the Prompt Templates">
        <caption>Grounding Data Sources for the Prompt Templates</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91528e235">Prompt Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91528e238">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91528e241">Grounding Data Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Prompt Template" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d91528e235 ">Generate Academic Insights</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Academic Term Enrollment</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Contact Profile</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Learner Program</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Record Alert</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM and Data Model Object (DMO)</td>

          </tr>
          <tr class="">
            <td data-label="Prompt Template" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d91528e235 ">Generate Current Term Insights</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Attendance</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Academic Term Enrollment</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Activity Grade</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Participant</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Rubric</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Prompt Template" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d91528e235 ">Generate Course Offering Participant Insights</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Academic Session Attendance</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Activity Grade</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Attendance</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Participation</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Participant</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">CRM</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e238 ">Course Offering Rubric</td>

            <td data-label="Grounding Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d91528e241 ">DMO</td>

          </tr>
        </tbody>
      </table>

- **[Set Up Einstein Academic Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_einstein_academic_insights.htm&release=264.0.0&type=5)**  
    Enable the required org preferences and configure the components to use Einstein Academic Insights.
- **[Generate Academic Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_academic_insights.htm&release=264.0.0&type=5)**  
    Use Einstein Academic Insights in Education Cloud to generate enrollment, profile, program, and record alert information on a student.
- **[Generate Current Term Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_current_term_insights.htm&release=264.0.0&type=5)**  
    Use Einstein Academic Insights to generate the current term insights on a student.
- **[Generate Course Offering Participant Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_generate_course_offering_participant_insights.htm&release=264.0.0&type=5)**  
    Get a quick summary of a student's attendance, grades, and participation in a specific course. Einstein Academic Insights generates the summary on the course offering participant record, so advisors can spot students who need support and follow up sooner.