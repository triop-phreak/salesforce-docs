---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d12e0c98ed52f1635faa814240b45bb10d84177c80c3992a8da0b6d9944a89
title: Collect Student Feedback Using Sentiment Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_surveys_collect.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a059d03ccdcd8cf418eacd5f3d4cbb7755e632a8bfce364abbee6e9d028024e
description: Use Salesforce Surveys to collect feedback from students on their support, program, and school experience at your institution.
products:
  - Nonprofit
  - Education
release: "264"
---
# Collect Student Feedback Using Sentiment Surveys

Use Salesforce Surveys to collect feedback from students on their support, program, and school experience at your institution.

- **[Learn About Sentiment Surveys](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    Sentiment surveys let you find out how students are feeling about their support and other experiences at your school. Using surveys, you can proactively identify the best ways to support your students. Review survey results with your team and with stakeholders such as a dean, provost, principal, or school board, and use the insights to improve the student experience.
- **[What Do You Want to Learn?](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    Consider what you want to learn from your survey through the lens of how you can improve your student support and educational experiences. How effective are your Success Plans? How supported do students feel as they navigate virtual learning? How prepared and supported do students feel as they apply to college or graduate school, or apply for financial aid?
- **[Collaborate with Your Support Staff](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    Creating a successful sentiment survey starts with your support staff—after all, they know their students the best. You might want to assemble a team of your top support staff to help with the process. Then consider these recommendations.
- **[Review Your Salesforce Survey Implementation Options](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    When planning your implementation, ask yourself these questions.
- **[Create a Trial Survey](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    Every org has access to create one free trial Salesforce Survey. You don't set up or purchase licenses for the trial survey. We recommend that you create a trial survey before fully implementing Salesforce Surveys.
- **[Set Up Your Survey Administrators](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    To set up your survey administrators, complete these steps. These instructions assume that you have access to the Survey Creator permission set.
- **[Create a Survey](https://help.salesforce.com/s/articleView?id=sfdo.ssh_surveys_collect.htm&release=264.0.0&type=5)**  
    Use Survey Builder to create the survey form.

## Learn About Sentiment Surveys

Sentiment surveys let you find out how students are feeling about their support and other experiences at your school. Using surveys, you can proactively identify the best ways to support your students. Review survey results with your team and with stakeholders such as a dean, provost, principal, or school board, and use the insights to improve the student experience.

There are many survey products out there. We'll get you started using Salesforce Surveys, but you can use the methodology for implementing surveys with any product.

## What Do You Want to Learn?

Consider what you want to learn from your survey through the lens of how you can improve your student support and educational experiences. How effective are your Success Plans? How supported do students feel as they navigate virtual learning? How prepared and supported do students feel as they apply to college or graduate school, or apply for financial aid?

In higher education, also ask students about:

- The support experience—appointment scheduling, topics, and the check-in process. How satisfied are students with their success team?
- The program experience—course offerings, department specifics, and end-of-term surveys. Did the student's coursework prepare them for a career in their desired field?
- The university experience—registration, university services, and event-based feedback. Do students have concerns about their financial well-being? Do they feel prepared to enter the job market?

## Collaborate with Your Support Staff

Creating a successful sentiment survey starts with your support staff—after all, they know their students the best. You might want to assemble a team of your top support staff to help with the process. Then consider these recommendations.

- Identify a clear survey goal.
- Research survey best practices on the web. Look at best practices and recommendations for question length, variation, balance, and style.
- Think backwards and consider the future reporting data points. Think about long-term data points that allow you to see a before-and-after result that can be shared with others, such as a dean, provost, principal, or school board.
- Review the [survey question types](https://help.salesforce.com/articleview?id=reference_survey_question_types.htm) in Salesforce Help.
- Keep your survey varied. Use a combination of question types, not only simple Yes or No questions.
- Consider [tailoring questions](https://help.salesforce.com/articleview?id=task_add_display_logic.htm&type=0) based on responses in the survey.
- Ensure that surveys comply with your institution's privacy and security policies.

## Review Your Salesforce Survey Implementation Options

When planning your implementation, ask yourself these questions.

- Who do you want to create surveys?
- How do you want to distribute surveys?
- How do you want to track survey responses?

You'll probably want to give only specific people on your team permission to create surveys. Let's call them _survey administrators_. They'll work with support staff to create surveys, write questions, and coordinate survey distribution and reporting. Survey administrators require the Survey Creator permission set and access to the Survey object and tab. Only users with the Survey Creator permission set can email unique survey links that can be associated with specific students.

After you know who will create surveys, decide how you want to implement the survey.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:19.801980198019802%">
            <col style="width:26.732673267326735%">
            <col style="width:26.732673267326735%">
            <col style="width:26.732673267326735%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11519e282">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11519e284">
                <p style="margin-bottom:0;">Generic Survey Link</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11519e290">
                <p style="margin-bottom:0;">Unique Survey Link</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11519e296">
                <p style="margin-bottom:0;">Portal Embedded</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e282 ">
                <p style="margin-bottom:0;">How do participants access the survey?</p>
              </td>

              <td data-label="Generic Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e284 ">
                <p style="margin-bottom:0;">Generic link in an email opens the survey in a
                  webpage</p>
              </td>

              <td data-label="Unique Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e290 ">
                <p style="margin-bottom:0;">Unique link in an email opens the survey in a
                  webpage</p>
              </td>

              <td data-label="Portal Embedded" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e296 ">
                <p style="margin-bottom:0;">In the portal</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e282 ">
                <p style="margin-bottom:0;">How is the survey sent?</p>
              </td>

              <td data-label="Generic Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e284 ">
                <p style="margin-bottom:0;">Survey administrators email participants using a
                  preconfigured email template that includes the survey link.</p>
              </td>

              <td data-label="Unique Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e290 ">
                <p style="margin-bottom:0;">Survey administrators click the Get Survey
                  Invitation action on a student's Contact record and copy a unique
                  link. Then they compose an email to the student and paste in the
                  copied link.</p>
              </td>

              <td data-label="Portal Embedded" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e296 ">
                <p style="margin-bottom:0;">No one sends anything. Students must know to visit
                  the portal page hosting the survey.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e282 ">
                <p style="margin-bottom:0;">How are survey results tracked?</p>
              </td>

              <td data-label="Generic Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e284 ">
                <p style="margin-bottom:0;">You can view aggregate survey responses in Survey
                  Builder. You can't see responses for a specific participant.</p>
              </td>

              <td data-label="Unique Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e290 ">
                <p style="margin-bottom:0;">Survey responses are associated with a specific
                  student and viewable via the Survey Invitations related list on the
                  student's Contact record. You can also view aggregate survey
                  responses in Survey Builder.</p>
              </td>

              <td data-label="Portal Embedded" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e296 ">
                <p style="margin-bottom:0;">You can view aggregate survey responses in Survey
                  Builder. You can't see responses for a specific student.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e282 ">
                <p style="margin-bottom:0;">What permissions do survey senders need?</p>
              </td>

              <td data-label="Generic Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e284 ">
                <p style="margin-bottom:0;">No special permissions are needed because the
                  sender uses an email template.</p>
              </td>

              <td data-label="Unique Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e290 ">
                <p style="margin-bottom:0;">The sender needs the Survey Creator permission set
                  to see the Get Survey Invitation action.</p>
              </td>

              <td data-label="Portal Embedded" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e296 ">
                <p style="margin-bottom:0;">No special permissions are needed because the
                  survey isn't sent via a link.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e282 ">
                <p style="margin-bottom:0;">Why choose this option?</p>
              </td>

              <td data-label="Generic Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e284 ">
                <p style="margin-bottom:0;">You want to send surveys using an easy template.
                  You want more control over who creates surveys.</p>
              </td>

              <td data-label="Unique Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e290 ">
                <p style="margin-bottom:0;">You want to track how specific students
                  responded.</p>
              </td>

              <td data-label="Portal Embedded" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e296 ">
                <p style="margin-bottom:0;">You want to solicit feedback in your student
                  portal.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e282 ">
                <p style="margin-bottom:0;">Is this option available in the trial?</p>
              </td>

              <td data-label="Generic Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e284 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Unique Survey Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e290 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Portal Embedded" class="slds-cell-wrap" style="vertical-align:top;" headers="d11519e296 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note You don't have to choose one implementation option. You can implement the same survey in multiple ways, or you can choose to implement each survey differently. For example, say you have a first-year orientation at the start of the fall term. You can send an email to the students that signed in at the event and you can host a survey for feedback on the event on your student portal.

## Create a Trial Survey

Every org has access to create one free trial Salesforce Survey. You don't set up or purchase licenses for the trial survey. We recommend that you create a trial survey before fully implementing Salesforce Surveys.

1. [Enable surveys](https://help.salesforce.com/articleview?id=task_enable_surveys.htm).
    
    To create surveys that are accessible in a student portal, select your site from the picklist on the Survey Settings setup page.
2. [Configure sharing settings for surveys](https://help.salesforce.com/articleview?id=task_update_surveys_sharing_settings.htm).
3. Update your Student Success Hub profiles.
    
    - Verify that your System Administrator profile has access to the Survey object and tab.
    - If you don't want your support staff to see the Surveys item yet, verify that your support staff profile doesn't include access to the Survey tab.
4. [Add the Surveys item to the Student Success Hub app navigation menu](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_app_basics.htm&release=264.0.0&type=5 "Complete these tasks for basic configuration of your Student Success Hub app.").
5. [Create a survey](https://help.salesforce.com/articleview?id=task_create_survey.htm).
    
    We suggest making a basic trial survey with only two or three questions.
6. For simplicity, distribute the trial survey by generating the survey link in Survey Builder and sending an email to a test Contact record.
7. Review the email that was sent to the test Contact record.

If your trial was a success and you like the Salesforce Surveys experience, contact your Salesforce representative for pricing and purchasing information.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important To fully implement Salesforce Surveys, you must purchase Survey Creator licenses. You can check your available user licenses on the Company Information page in Setup.

## Set Up Your Survey Administrators

To set up your survey administrators, complete these steps. These instructions assume that you have access to the Survey Creator permission set.

1. [Give users permission to create surveys.](https://help.salesforce.com/articleview?id=concept_create_send_permission.htm&type=5)
    
    The Survey Creator license comes with a predefined Survey Creator permission set. Assign this permission set to any user who will:
    
    - Create surveys.
    - Send unique survey links. This implementation option allows users with the Survey Creator permission set to generate unique survey links and see a student's survey responses.
2. Give users access to the Surveys tab.
    
    Update your survey administrators' user profiles to include access to the Surveys item in the Student Success Hub app. Alternatively, you can create another permission set that gives access to the Surveys tab.
3. Optionally, verify that the Get Survey Invitation action is on your Contact page layout.
    
    If you want to send unique survey links, make sure the Contact page layout includes the Get Survey Invitation action.
4. [Optionally, add a related list to the Contact page layout](https://help.salesforce.com/articleview?id=concept_survey_invitation_related_list.htm&type=5).
    
    If you want to send unique survey links, add the Survey Invitations related list to the Contact page layout. This related list lets survey administrators view and manage a student's survey invitations from the Contact record.

## Create a Survey

Use Survey Builder to create the survey form.

1. In the Student Success Hub app navigation menu, select **Surveys**.
2. Click **New**.
3. Use Survey Builder to create a welcome page, enter your questions, and create a thank you page. You can even preview your survey to make adjustments.
4. Click **Activate** to make your survey live.

To get links to your survey, click **Send** at the top of Survey Builder. Then specify the [survey invitation settings](https://help.salesforce.com/articleview?id=reference_survey_invitation_settings.htm).