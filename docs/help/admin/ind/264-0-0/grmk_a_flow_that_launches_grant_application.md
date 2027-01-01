---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5324c9e83897826c3fcea79be6cab6d4a479c6115db02a4971932257e18a8d86
title: Manage Grant Applications and Use Flow to Launch an Application for a Grantseeker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_a_flow_that_launches_grant_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_a_flow_that_launches_grant_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ab72da99100e137956aed21031d43932c1922842cb276ef913bda70c6bd8714
description: Make it easy for grantseekers to apply for funding by creating a multiphase or multi-section application by using Form Framework. Set up Grantmaking forms and applications for your Experience Cloud site. Then, create a flow to create a grant application for an applicant, and launch the flow by using a button in your Experience Cloud site.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Manage Grant Applications and Use Flow to Launch an Application for a Grantseeker

Make it easy for grantseekers to apply for funding by creating a multiphase or multi-section application by using Form Framework. Set up Grantmaking forms and applications for your Experience Cloud site. Then, create a flow to create a grant application for an applicant, and launch the flow by using a button in your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2696e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">To use Grantmaking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">Grantmaking Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">To manage a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">Manage Flow app permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">To use the flow in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">
              <p>Grantmaking for Experience Cloud</p>
              <p>AND</p>
              <p>Run Flows app permission</p>
              <p>AND</p>
              <p>Read,
                Create, and Edit access on action plans</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Read
                access on action plan templates</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read access on
                contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">To use the Application Form object in CRM:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">Grantmaking Application Management by Internal User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">To use the Application Form object in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2696e70 ">Grantmaking Application Management by External User</td>

          </tr>
        </tbody>
      </table>

You can use the Application Form object or the Individual Application object to track applications, however, Individual Application won’t receive future platform enhancements.

1. Create grantmaking application forms on the Application Form object by using Form Framework.
    1. Create Omnistudio or flow-based forms for each section of your application. Create an editable and read-only version of each form.
        
        For a flow, create a screen flow with a text input variable named `recordId`, and create a matching read-only flow for the same section. See [Create a Form](https://help.salesforce.com/s/articleView?id=ind.grmk_create_grantmaking_form.htm&type=5&language=en_US).
    2. Create application render method records and map them to the Omnistudio or flow-based forms.
        
        For a flow, set Method Type to **Flow** and enter the flow's API name in Method Name. Method Record is for Omnistudio only. See [Create Application Render Methods for a Form](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_create_application_render_methods.htm&type=5&language=en_US).
    3. Create an application stage definition record that maps to the application render methods, bundling the editable and read-only versions to create the complete form section.
        
        For Type, select **Form Framework**.
    4. Create and publish an action plan template and set **Application Form** as the Target. Add intake form sections that map to separate application stage definitions.
        
        When you add an intake form section, select **Required** to make that section mandatory.
    5. Add the action plan template to the Funding Opportunity.
2. The Grantmaking Experience Cloud template includes the Form Framework components on the Application Form and Intake Form Section record pages. To add the components to a record page manually:
    1. Add the Form Overview and Form Review components to the Application Form record pages.
    2. Add the Form Section component to the Intake Form Section record page.
3. From Setup, in the Quick Find box, enter Flows, and then select **Flows**. Click **New Flow**, search for Grantmaking, and select **Grantmaking: Apply for Funding Opportunity Using Application Form**.
    
    Templates appear after you search. Read the description on each flow element to learn how to customize the flow. Don't select **Grantmaking: Apply for Funding Opportunity**. That template creates an Individual Application, which won't receive future platform enhancements.
4. The final screen in the flow provides a link to the application form that the flow creates. Optionally, replace the link with a custom Lightning web component that goes to the application form record.
5. To launch your version of the Grantmaking: Apply for Funding Opportunity Using Application Form flow template, create a flow action on Funding Opportunity. Add the action to Funding Opportunity in Experience Cloud.

#### See Also

- [Form Framework](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework.htm&language=en_US)
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Redirect Flow Users with a Local Action](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_finish_override.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?language=en_US&id=platform.lightning_app_builder_customize_lex_pages.htm)