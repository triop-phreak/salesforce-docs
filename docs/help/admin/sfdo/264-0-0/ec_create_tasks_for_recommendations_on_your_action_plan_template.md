---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5379b8cefcc815507c66e1163690c0a03a9ba207687e01cdcc3ebd47986427e
title: Create Tasks for Recommendations on Your Action Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_tasks_for_recommendations_on_your_action_plan_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_tasks_for_recommendations_on_your_action_plan_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e0bcca5d5c4e2d13a9ee67b6cdba30c817228c71166eee98e448bee3e16f059
description: To send surveys to recommenders, create a stage for each recommendation in your application form. For example, if you want a recommendation from a parent and one from a teacher, create a separate application stage for each recommendation.
products:
  - Education
release: "264"
---
# Create Tasks for Recommendations on Your Action Plan Template

To send surveys to recommenders, create a stage for each recommendation in your application form. For example, if you want a recommendation from a parent and one from a teacher, create a separate application stage for each recommendation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142025e68">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142025e70">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142025e68 ">To configure dynamic applications:

            </td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d142025e70 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Create a stage in your application's action plan template to send the recommendation survey. See [Set Up Your Application Stages](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5 "Create application stage definition records to represent the different stages of your application, and copy and use Education Cloud Omniscripts and Flexcards to collect and show applicant information.").
2. Create application render method and application render method assignment records for your EDU Admissions/RequestRecommender Omniscript and EDUAdmissionsRecommenderRecommendationWrapper flexcard. See [Build Your Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5 "Create Application Render Method records and Application Render Method Assignment records to build your application. Application render method records identify the Omniscript or Flexcard used to collect or show information. Application Render Method Assignment records link Application Render Methods with Application Stage Definitions.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note You can use the same application render method for each recommendation stage.
3. Assign the application stage definition record to the action plan template for your application.
    
    See [Create and Set Up an Action Plan Template for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5 "Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.").