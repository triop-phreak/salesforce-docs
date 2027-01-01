---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c227ebc1f442c5fbf47bb0076c4f94a815be5772229fb4f613dcba565d3f414d
title: Set Up Reusable Evaluation Workflows for Grant Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_set_up_reusable_evaluation_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_reusable_evaluation_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 652260cfdf78471d1c1196458c0d9a0fb219ececab7a142d31e5472d090c730e
description: Standardize multi-stage grant evaluation workflows by creating reusable Action Plan Templates for the Application Form Evaluation object. Define evaluation sections, set their display order, and configure preset and custom field values. Then apply the template to an evaluation to generate all sections with consistent criteria across your grant programs.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up Reusable Evaluation Workflows for Grant Applications

Standardize multi-stage grant evaluation workflows by creating reusable Action Plan Templates for the Application Form Evaluation object. Define evaluation sections, set their display order, and configure preset and custom field values. Then apply the template to an evaluation to generate all sections with consistent criteria across your grant programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10805e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10805e67 ">To create Action Plan Templates and action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10805e67 ">Action Plans permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10805e67 ">To access Grantmaking features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10805e67 ">Grantmaking Manager permission set and Grantmaking Application Management by
              Internal User permission set</td>

          </tr>
        </tbody>
      </table>

Turn on Track Applications in your org. From Setup, in the Quick Find box, enter Grantmaking Settings, select **Grantmaking Settings**, and turn on **Track Applications through the intake process to the decision using the Application Form, Application Form Evaluation, and related objects**. See [Turn on Track Applications](https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_track_applications.htm&release=264.0.0&type=5 "Track applications from intake through decision by using Application Form, Application Form Evaluation, and related objects. Application Form is the standard for applications across Nonprofit Cloud and Industries.").

## Create an Action Plan Template

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a descriptive name for the template, for example, Technical Review.
4. For Action Plan Type, select **Industries**.
5. For Target Object, select **Application Form Evaluation**.
6. Save your changes.
7. To define the structure of the template, create evaluation sections on the Items tab of the Action Plan Template record.
    
    For each evaluation section, create a reviewer form and an application stage definition. See [Manage Grant Applications and Use Flow to Launch an Application for a Grantseeker](https://help.salesforce.com/s/articleView?id=ind.grmk_a_flow_that_launches_grant_application.htm&release=264.0.0&type=5 "Make it easy for grantseekers to apply for funding by creating a multiphase or multi-section application by using Form Framework. Set up Grantmaking forms and applications for your Experience Cloud site. Then, create a flow to create a grant application for an applicant, and launch the flow by using a button in your Experience Cloud site.").
    
    1. In **Application Form Evaluation Sections**, click **New Application Form Evaluation Section**. Enter a name, select the application stage definition, and, to make the section mandatory, select **Required**.
    2. Save your changes.
8. (Optional) Add custom fields to the evaluation section item.
    1. On the Action Plan Template record, from Setup ![setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/resources-global/_corporate/images/lex_setup_gear.png), click **Edit Page**.
    2. Select the **Application Form Evaluation Section** template item.
    3. Click **Select** under Editable Custom Fields.
    4. Add the custom fields to the template, and then click **Ok**.
    5. Save your changes. Salesforce saves the standard page as a custom page. Activate the custom page.
9. (Optional) Customize display columns on the evaluation section item.
    1. On the Action Plan Template record, from ![setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/resources-global/_corporate/images/lex_setup_gear.png), click **Edit Page**.
    2. Select the **Application Form Evaluation Section** template item.
    3. Click **Select** under Application Form Eval Section Columns.
    4. Edit or add new columns, and then click **Ok**.
    5. Save your changes. Salesforce saves the standard page as a custom page. Activate the custom page.
10. To change the display order of evaluation sections, click **Reorder** and arrange the sections.
11. When you've finished adding and ordering sections, click **Publish Template**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_note.png)
    
    Note After you publish a template, you can't add, remove, or reorder sections. To make changes, create a template.

## Add the Action Plan List Component to the Application Form Evaluation Record Page

This is a one-time setup so you can apply the Action Plan Template you created to an Application Form Evaluation record.

1. From Setup, search for and select **Lightning App Builder**.
2. Open the Application Form Evaluation record page.
3. To open the page in Lightning App Builder, click **Edit**.
4. Drag the **Action Plan List** component on to the page.
5. Save and activate the page.

## Apply the Template to an Evaluation

1. From the App Launcher, find and select **Application Form Evaluations**.
2. Select the evaluation record that you want to apply the template to.
    
    Create the evaluation first. From Application Form Evaluations, click **New** and select the application form, or run **Grantmaking: Assign Application Form Evaluations in Batch**. See [Automate Funding Application Tasks](https://help.salesforce.com/s/articleView?id=ind.grmk_automate_funding_application.htm&release=264.0.0&type=5 "Learn about the Grantmaking flows that make application-related tasks easy. You can use the Application Form and Application Form Evaluation objects, or the Individual Application and Application Review objects to track and review applications; however, Individual Application and Application Review won’t receive future platform enhancements.").
3. On the Action Plans related list, click **New Plan**.
4. Enter a name for the action plan and select a start date.
5. For Action Plan Template, search for and select your published evaluation template.
6. Click **Next**.
7. Review the evaluation sections and save your work.