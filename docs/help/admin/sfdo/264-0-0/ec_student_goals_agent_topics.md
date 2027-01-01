---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9847a4bae75482bc51adbd73a5422ce1dfe69dabcc1799ef10c805e98d2958f
title: Student Goals Agent Subagents and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_student_goals_agent_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_student_goals_agent_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57d0311b6fba581d5799f56e79d2291ddadc043c8442743438a392ae737bd312
description: Use the Student Goals Agent to help your students define and achieve life goals with AI-powered guidance based on their profile, preferences, and assessment insights. You can find information on campus resources such as services, activities, clubs, programs, courses, or action plans.
products:
  - Education
release: "264"
---
# Student Goals Agent Subagents and Actions

Use the Student Goals Agent to help your students define and achieve life goals with AI-powered guidance based on their profile, preferences, and assessment insights. You can find information on campus resources such as services, activities, clubs, programs, courses, or action plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

The Student Goals Agent includes these subagents and actions:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83563e78">Subagent</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83563e81">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83563e84">Included Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d83563e78 ">Self Serve Student Goals</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83563e81 ">Use this subagent to discover formalized, personalized, and actionable goals.
            This includes suggesting SMART goals across key areas such as career, academics,
            wellness, personal and professional skills, and engagement for career readiness and
            holistic development. Empower students by creating goals with specific names and
            target completion dates. Also, find campus resource recommendations to achieve
            goals.</td>

          <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d83563e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_suggest_student_goals.htm&amp;language=en_US" target="_blank">Suggest Student Goals</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_create_goal.htm&amp;language=en_US" target="_blank">Create Goal</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_find_campus_resources.htm&amp;language=en_US" target="_blank">Find Campus Resources</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d83563e78 ">Advising Assist Student Goals</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83563e81 ">
            <p>Use this subagent to assist an advisor to support a student in discovering
              formalized, personalized, and actionable goals. The capabilities include:</p>
            <ul>
              <li>Suggest Specific, Measurable, Achievable, Relevant, and Time-bound (SMART) goals
                for a student across key areas such as career, academics, wellness, personal and
                professional skills, and engagement for career readiness and holistic
                development.</li>

              <li>Create goals for a student with a specific name and target completion date.</li>

              <li>Find campus resource recommendations to achieve goals.</li>

            </ul>
          </td>

          <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d83563e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_suggest_student_goals.htm&amp;language=en_US" target="_blank">Suggest Student Goals</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_create_goal.htm&amp;language=en_US" target="_blank">Create Goal</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_edu_find_campus_resources.htm&amp;language=en_US" target="_blank">Find Campus Resources</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Student Goals Agent is designed to provide quick responses to users, saving valuable time for your staff. However, some queries require personal attention. To redirect unanswered conversations to a human representative, set up an escalation subagent. See [Route Conversations from a Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&language=en_US).