---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a87ff5c9e8f3c41c84ad12e4459567d05c0ad9e82336127714c65f60ad65e25
title: Intelligent Question Generation for Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_intelligent_question_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_intelligent_question_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c51bf643337f0fac1b86375863ffeb3e8e2715fbf4a87fb230e4fcee49ff74
description: Intelligent Question Generation uses Einstein generative AI and a predefined prompt template to draft support-program intake questions. Add instructions to tailor drafts, then review and edit them before creating an assessment.
products:
  - Education
release: "264"
---
# Intelligent Question Generation for Education Cloud

Intelligent Question Generation uses Einstein generative AI and a predefined prompt template to draft support-program intake questions. Add instructions to tailor drafts, then review and edit them before creating an assessment.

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
            <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Education Cloud and the Agentforce for Education add-on license.</p>
            <p style="margin-bottom:0;">To purchase
              the Agentforce for Education add-on, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

As a director or advisor, creating assessments for enrollment into various support programs can be a tedious process.

Intelligent Question Generation uses Einstein generative AI to instantly generate relevant questions. A predefined prompt template determines the context for question generation. Use the Support Program Intake Questions prompt template from Education Cloud to generate intake assessment questions for support programs. If required, provide additional instructions to specify your requirement. Einstein generates draft questions that you can modify and use to create an assessment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

## Set Up Your Org for Intelligent Question Generation

Configure your org to enable Intelligent Question Generation for Education Cloud.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To set up your org: | Education Cloud Full Access |

Prerequisites:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Intelligent Question Generation uses [Einstein Generative AI](https://help.salesforce.com/s/articleview?id=ai.generative_ai_about.htm) and consumes Einstein Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleview?id=ai.generative_ai_solutions.htm) are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/) for more information.

- Student Success is enabled in your org. See [Set Up the Student Success App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_student_success_app.htm&release=264.0.0&type=5 "Configure Student Success in Education Cloud to provide proactive and personalized support to learners across academics, financial aid, careers, and life goals.").
- Program and Benefit Management is enabled in your org. See [Set Up Common Features That Extend Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.").
- Einstein is enabled in your org. See [Set Up Common Features That Extend Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.").
- Discovery Framework is enabled in your org. See [Set Up Common Features That Extend Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.").

1. Enable Intelligent Question Generation in your org. See [Set Up Common Features That Extend Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.").
2. Provide the required permissions to users:
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. From the list, select the user that requires access to Intelligent Question Generation.
    3. Under Permission Set Assignments, click **Edit Assignments**.
    4. Add these permission sets:
        - Education Cloud Full Access
        - Intelligent Question Generation Access
        - Prompt Template User
        - Omnistudio Admin
    5. Save your changes.
3. Provide the required object permissions to the Standard User profile for creating assessment questions:
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. From the list, select **Standard User**.
    3. Click **Edit**, and then under Standard Object Permissions, provide read, create, edit, and delete access to these objects:
        - Assessment Question Config
        - Assessment Question Set Config
    4. Save your changes.
4. Provide the required permissions to the Standard User profile for creating and editing assessments. See [Create a Permission Set for an Omnistudio Standard User](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_standard_read_only_user_profile_6725_std.htm&language=en_US).