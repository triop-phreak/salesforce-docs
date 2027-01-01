---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a957307cc5d0d18dc348fd34b33e2f4f74ad42874f0bfddf0e481a15cb79d5
title: Create Intake Assessment Questions with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_intake_assessment_questions_with_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_intake_assessment_questions_with_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e22283dab9f0a9fe3c1accfa6a4e7eae4d34ba5aa7ee4509b697a2763e7c6a0
description: Create intake assessment questions using Intelligent Question Generation with Einstein generative AI.
products:
  - Education
release: "264"
---
# Create Intake Assessment Questions with Einstein

Create intake assessment questions using Intelligent Question Generation with Einstein generative AI.

Ensure that these add-ons are installed in your org:

- EducationCloudAddOn
- EinsteinGPTPlatformAddOn
- IntelligentQuestionGnrnAddOn

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163251e37">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163251e39">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d163251e37 ">To create assessment questions by using Intelligent Question Generation:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d163251e39 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Intelligent Question Generation Access</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note This tool uses generative AI, which can produce inaccurate or harmful responses. Review for accuracy and safety before using.

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Draft with Einstein Using Instructions**.
3. Select a prompt template based on your requirement. For example, select Support Program Intake Questions to generate intake assessment questions for support programs.
4. For Object and Record, select the object and specify the record. For example, select Program, and then select Career Development to generate assessment questions relevant to the Career Development program.
5. Click **Next**.
6. If necessary, under Additional Instructions, enter the details of your assessment scenario. For example, enter career development for freshmen, interests, and goals to generate questions relevant to the Career Development program for freshmen.
7. Click **Draft Questions**.
8. Modify the questions and the response values as necessary, and then click **Create**.
    
    The selected assessment questions are saved.
9. On the Create Form page, create the assessment by using Omni Script.
    
    See [Create an Intake Assessment for a Support Program](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_intake_assessment_for_a_support_program.htm&release=264.0.0&type=5 "Create an Omni Process that shows assessment questions and captures responses when learners enroll in a program.").