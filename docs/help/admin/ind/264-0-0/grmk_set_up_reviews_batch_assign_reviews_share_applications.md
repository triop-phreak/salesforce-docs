---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 063b87c3f7564f917eb8177172886cdda9b6539c0a6fd3e7c73f1244ff51f292
title: Set Up Grant Application Reviews, Assign a Group of Reviews, and Share Application Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_set_up_reviews_batch_assign_reviews_share_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_reviews_batch_assign_reviews_share_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 577148b91a6450f26fb5a78f3df5a650f44a46df4427daf13f468e7787644eb0
description: Create review workspaces for grant applications that provide a way for reviewers to enter their feedback and ratings. Make it easy for grant managers to assign multiple applications to one reviewer at once. Make sure that reviewers can see the records related to the grant application. Create flows by using the Assign Reviews in Batch and Share Application Review flow templates and customize the flows for your organization’s needs.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up Grant Application Reviews, Assign a Group of Reviews, and Share Application Records

Create review workspaces for grant applications that provide a way for reviewers to enter their feedback and ratings. Make it easy for grant managers to assign multiple applications to one reviewer at once. Make sure that reviewers can see the records related to the grant application. Create flows by using the Assign Reviews in Batch and Share Application Review flow templates and customize the flows for your organization’s needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3335e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3335e70 ">To create a review workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3335e70 ">Grantmaking Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3335e70 ">To manage a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3335e70 ">Manage Flow app permission</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_tip.png)

Tip To control which evaluation sections each reviewer can see, enable Compliant Data Sharing for the Application Form Evaluation Section entity and assign reviewers as participants on specific sections. This allows multiple specialists such as financial, technical, and legal reviewers to work on the same evaluation simultaneously without seeing each other's sections. See [Control Reviewer Access to Evaluation Sections with Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.grmk_enable_cds_evaluation_sections.htm&release=264.0.0&type=5 "Prevent reviewer bias and protect evaluation data by enabling Compliant Data Sharing (CDS) for the Application Form Evaluation Section entity. Assign reviewers as participants on individual evaluation sections so each reviewer sees only the sections relevant to their role.").

1. Set up grant application reviews so that reviewers can enter their feedback and ratings.
    1. Create review workspaces on the Application Review object by using [Form Framework](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework.htm&language=en_US).
    2. Add the application stage definition that represents the reviewer form to the application review.
2. Assign a group of reviews by manually adding the components to a record page.
    
    The Grantmaking Experience Cloud template includes the Form Framework components on the Application Review record page.
    
    1. To show the application details, add the [Form Review component](https://help.salesforce.com/s/articleView?id=ind.grmk_form_application_components.htm&language=en_US).
    2. To show the form to be completed by the reviewer, add the Form Section component.
3. To share application records, launch a flow created from the Share Application Review flow template.
    1. Set up [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&language=en_US).
    2. Create a flow by using the Share Application Review flow template and customize it to work with your Stage Management setup.
        
        Learn how to customize the flow to suit your organization's needs by reading the descriptions in each flow component.
    3. Create a flow by using the Batch Assign Reviews flow template.
    4. To launch your version of the Batch Assign Reviews flow template, on the Individual Application record page, [create a quick action button to launch the flow](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&language=en_US).

#### See Also

- [Form Framework](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework.htm&language=en_US)
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?language=en_US&id=platform.lightning_app_builder_customize_lex_pages.htm)