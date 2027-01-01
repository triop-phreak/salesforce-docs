---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24eb45a51ee174d56fb613b1c2de54f2befce63e91b38bc31ec965c5eb329adb
title: Send Course Load Details and Create Course Offering Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_send_course_load_create_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_send_course_load_create_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f2f021154e39dadfee7ae65bd075bd7af8019606f6aa8405829ee957216e518
description: "Modify the EDU Course Operations: Create Course Load and Slack Channel flow after you create the Course Operations Agent. The updated flow calls the agent to send course load information and create course offering channels for faculty in Slack."
products:
  - Education
release: "264"
---
# Send Course Load Details and Create Course Offering Channels

Modify the EDU Course Operations: Create Course Load and Slack Channel flow after you create the Course Operations Agent. The updated flow calls the agent to send course load information and create course offering channels for faculty in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d71145e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71145e71 ">To turn on Advanced Academic Operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71145e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71145e71 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71145e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you start, [create the Course Operations Agent](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_operations_topics_in_agentforce.htm&release=264.0.0&type=5 "Configure a Course Operations Agent that assists faculty to manage courses, engage with students and teaching assistants, identify at-risk students, and coordinate student support.").

1. From Setup, find and select **Flows**.
2. Select **EDU Course Operations: Create Course Load and Slack Channel**.
3. Click **Save as New Flow**.
4. To change any of the default schedules, in the Start element, click **Scheduled Paths**, and then update the offset number and offset options.
5. After the Get Faculty Slack User element, add an element that calls the Course Operations Agent.
    
    The agent sends course load information to the faculty Slack user in a direct message in Slack.
    
    1. After the Get Faculty Slack User element, click **Add Element**.
    2. Search for and select the Course Operations Agent that you created.
    3. Give the element a label and an API name.
        
        For example, name the element Get Course Load from Agent.
    4. For Set Input Values, enter an agent request that gets the primary faculty's course load for the academic session.
        
        For example, enter Get course load for Primary Faculty ID {!LoopThroughPrimaryFacultyIds} for Academic Session ID {!$Record.Id}.
6. Complete the Default Outcome and the No paths of the Have Only Course Load? element.
    1. For the Default Outcome path, add an element that calls the Course Operations Agent.
        
        The agent sends only course load information to the faculty Slack user in a direct message.
        
        For example, name the element Send Course Load to Faculty. For Agent Request, enter Send the course load {!GetCourseLoadFromAgent.agentResponse} to {!Get\_Faculty\_Slack\_User.facultyUserId} in a direct message.
    2. For the No path, add an element that calls the Course Operations Agent.
        
        The agent sends the course load information to the faculty Slack user and asks if they want to create channels for their course offerings.
        
        For example, name the element Send Course Load and Ask Faculty to Create Channel. For Agent Request, enter Send the course load {!GetCourseLoadFromAgent.agentResponse} and ask "Would you like to create channels for course offerings?" to {!Get\_Faculty\_Slack\_User.facultyUserId} in a direct message.
7. Save and activate the flow.