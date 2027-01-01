---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e449406e7f8a8b9953e3278359e806a1388e885a3293889c4aa6a84a65ab42e
title: Add a Feedback Request Exercise with an Assessment Survey for Peers and Managers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_feedback_request_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_feedback_request_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428f58927f21dc9bc22ea135344edb3b694a5b5d2b92609c1b0f50ef024c9bac
description: Enablement admins add the Feedback Request exercise to a program and specify the assessment survey that reviewers complete and the number of reviewers that an Enablement user must select. After the program is published and made available, users submit their content for review and select the required number of reviewers.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add a Feedback Request Exercise with an Assessment Survey for Peers and Managers

Enablement admins add the Feedback Request exercise to a program and specify the assessment survey that reviewers complete and the number of reviewers that an Enablement user must select. After the program is published and made available, users submit their content for review and select the required number of reviewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>, Editions for an additional cost</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7367e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7367e60 ">To add assessment surveys to Feedback Request exercises:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7367e60 ">
              <p>Read on Surveys (enabled on the default Manage Enablement Essentials permission set
                and the default Manage Enablement Lite Essentials permission set)</p>
              <p>AND</p>
              <p>Sharing access
                to assessment surveys</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement Programs OR Design and
                Deliver Enablement Lite Programs</p>
            </td>
          </tr>
        </tbody>
      </table>

If you’re trying Enablement Lite, surveys aren’t included like they are with the full Enablement license. The default assessment survey, Discovery Call Assessment, isn’t provided. The Enablement Lite default permission sets still provide read access to surveys and create, read, edit, and delete access to related survey objects. You can give access to create surveys outside of these default permission sets. When you upgrade to full Enablement, the Enablement Resources Manager permission set group becomes available and includes access to create surveys by default.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_important.png)

Important Feedback Request exercises aren’t supported in Partner Enablement programs in Experience Cloud sites.

1. In Program Builder, add the Feedback Request exercise to a program and reference your assessment survey.
    
    ![Feedback Request exercise in Program Builder, showing the options to select an assessment survey and specify the number of reviewers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/enablement/images/enablement_feedback_request_program_builder.png)
    
    1. Add the Feedback Request exercise to the program canvas (1).
    2. In the exercise properties, for Assessment Survey, select the assessment survey you want to use (2).
    3. For Number of Reviewers, specify the number of peers, managers, or other users that you want Enablement users to select for gathering feedback (3).
2. Finish assembling the program, and then publish it and assign it to Enablement users. See [Launching Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_publish_assign_parent.htm&release=264.0.0&type=5 "After you develop programs and measures in a sandbox, deploy them to production. Make Enablement programs available to users by publishing programs, assigning programs to users directly, and sharing programs so uses can self-enroll.").

When Enablement users take the program with the Feedback Request exercise, they’re required to specify the URL to the content they want reviewed (1) and select the specified number of reviewers (2).

![Feedback Request exercise in the Guidance Center, showing the required fields that the Enablement user completes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/enablement/images/enablement_feedback_request_guidance_center.png)

The selected reviewers receive an email invitation to complete the corresponding assessment survey. When reviewers submit their feedback, a flow is triggered for sending an in-app notification to the Enablement user. In the Guidance Center, Enablement users can view the submitted feedback.

Enablement admins can analyze reviewer responses against changes in user behavior using these reports.

- Feedback Responses to All Questions
- Feedback Responses to Rating Questions

Enablement admins can also monitor Feedback Request exercise progress from these widgets in the latest Enablement dashboard folder.

- Number of Feedback Survey Responses Submitted
- Feedback Responses by Assignee
- Feedback Responses by Exercise

#### See Also

- [Guidelines for Assembling Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_overview.htm&release=264.0.0&type=5 "With your Enablement measures planned and implemented, and your content ready to go, bring all the ingredients together in Program Builder. Organize your programs appropriately to help users have efficient, enjoyable experiences that help them achieve outcomes and milestones. Write helpful and instructive titles and descriptions for users who take your programs.")
- [Guidelines for Assessment Surveys with Feedback Request Exercises](https://help.salesforce.com/s/articleView?id=sales.enablement_feedback_request_take.htm&release=264.0.0&type=5 "Review the permissions required to work with Peer and Manager Feedback Request exercises. Learn guidelines for creating assessment surveys, sending feedback requests, and providing survey responses.")
- [Take Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_program_complete.htm&release=264.0.0&type=5 "You can take Enablement programs when an Enablement admin assigns you to a program or shares a program with you for self-enrollment. Take an assigned program starting at 12 AM on the start date, or take a self-enrolled program anytime after you enroll.")
- [Enablement Reports and Report Types](https://help.salesforce.com/s/articleView?id=sales.enablement_reports.htm&release=264.0.0&type=5 "Prebuilt reports are available for tracking users’ progress toward completing programs, milestones, exercises, and outcomes. If you want to create your own Enablement reports, several report types (also referred to as pre-designed custom report types) are also available.")