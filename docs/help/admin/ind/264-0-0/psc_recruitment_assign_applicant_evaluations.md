---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e868cf5c5a07f7adf3351e52e9ed620beea9b92ff1e622c7d2b958142f3b90
title: Create and Assign Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_assign_applicant_evaluations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_assign_applicant_evaluations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7f24bfa60f370c758b6cb80d43760fbaff6cc211f4665334d2868b60be39767
description: Create application form evaluation records with the hiring manager and interviewers as evaluators. Add action plans to the application form evaluation records to create assessment tasks for the evaluators. Share an application form and the related application form evaluations with the hiring manager and the interviewers.
products:
  - Public Sector
release: "264"
---
# Create and Assign Evaluations

Create application form evaluation records with the hiring manager and interviewers as evaluators. Add action plans to the application form evaluation records to create assessment tasks for the evaluators. Share an application form and the related application form evaluations with the hiring manager and the interviewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88861e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88861e60 ">To create application form evaluations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88861e60 ">Talent Recruitment Management Specialist Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88861e60 ">To create action plans and include assessment tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88861e60 ">
              <p dir="ltr">Dynamic Assessment Access</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Industries Assessment</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Action Plans</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Talent Recruitment Management Specialist Access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88861e60 ">To share application forms and application form evaluations in a compliant
              manner:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88861e60 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

1. [Filter job applications for a recruitment requisition](https://docs.google.com/document/d/1kS2zF0vRofu2R8LqELdYpiqp-yHbfQdCjuWmE4kKys4/edit#heading=h.qy9j044zx9de) to view application forms in the Screened stage.
2. Apply filters on the search results to find a particular applicant’s application form.
3. Select the application form from the search results.
4. Update the application form stage to **Evaluation**.
5. Share the application form with the hiring manager and interviewers.
    1. Click the **Related** tab, and on the Application Form Participants related list, click **New**.
    2. In Participant, select **User**, and then search for and select the hiring manager.
    3. In Participant Role, select the compliant data sharing role for the hiring manager.
    4. To add context about the participant, enter your comments.
    5. Select **Active**.
    6. Save your changes.
    7. Similarly, share the application form with the interviewers.
6. Create an application form evaluation with the hiring manager as the evaluator.
    1. Click the **Evaluation** tab, and on the Application Form Evaluations related list, click **New**.
    2. In Application Form Evaluator, search for and select the hiring manager.
    3. Save your changes.
        
        The record page of the application form evaluation opens.
7. Add an action plan for the evaluation.
    1. Click the **Action Plans** tab, and on the Action Plans list, click **New Plan**.
    2. Enter a name for the action plan and select a start date.
    3. Select the action plan template for the action plan.
    4. Click **Next**, and then save your changes.
8. Share the application form evaluation with the hiring manager.
    1. Click the **Related** tab, and on the Application Form Evaluation Participants related list, click **New**.
    2. In Participant, select **User**, and then search for and select the hiring manager.
    3. In Participant Role, select the compliant data sharing role for the hiring manager.
    4. To add context about the participant, enter your comments.
    5. Select **Active**.
    6. Save your changes.
9. Similarly, create application form evaluations and action plans for the interviewers, and then share the records with them. If necessary, create an application form evaluation and action plan for an HR specialist to provide their feedback.