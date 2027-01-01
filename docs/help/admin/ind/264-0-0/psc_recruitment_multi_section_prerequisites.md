---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f42199e663935b8a60f33516c77e20b2b039285bbbb69f84fd72a89959fc91b
title: Configure Prerequisites for Multi-Section Job Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_multi_section_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_multi_section_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d299b42b66812185453d6a6eb4eb656226ad55e99831e9e9104863c32d1e3d4
description: Before you set up job applications with sections, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Multi-Section Job Applications

Before you set up job applications with sections, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73913e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">To enable Form Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">To customize the Application Form and Intake Form Section record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">
              <p dir="ltr">Customize Application</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Form Framework Manager</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Talent Recruitment Management Specialist Access</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">
              <p dir="ltr">Create and Set Up Experiences AND View Setup and Configuration AND be a
                member of the site</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">View Setup and Configuration AND be a member of the site AND an
                experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">To add the Form Framework components to an Experience Cloud page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73913e55 ">
              <p dir="ltr">Form Framework Manager</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Talent Recruitment Management Specialist Access</p>
            </td>

          </tr>
        </tbody>
      </table>

## Enable Form Framework

1. From Setup, in the Quick Find box, enter Form Framework, and select **Form Framework Settings**.
2. Turn on Create and manage Form Framework.

## Assign User Permissions for Multi-Section Job Applications

1. Assign these permission sets to users who set up job applications.
    
    - Action Plans
    - Form Framework Manager
    - Talent Recruitment Management Specialist Access
    - OmniStudio Admin
2. Assign these permission sets to employees who review job applications.
    
    - Action Plans
    - Form Framework User
    - Talent Recruitment Management Hiring Manager Access OR Talent Recruitment Management Employee Access
    - OmniStudio User
3. Assign these permission sets to your career site users who apply for jobs.
    
    - Action Plans
    - Form Framework for Experience Cloud
    - Talent Recruitment Management Applicant Access
    - OmniStudio User

## Add Form Framework Components to Application Form Record Page

1. Create a record page for the Application Form object, or edit or clone an existing page.
    
    See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
2. Add the Form Overview component to the record page.
    1. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
    2. Click the newly added tab, and in the Tab Label dropdown list, select **Custom**.
    3. In Custom Label, enter Application Overview, and then click **Done**.
    4. Select the Form Overview tab on the page canvas and drag **Form Overview** from the Components list to the tab.
    5. In the properties panel, in Form Section Configuration, select **Intake Form Section**.
    6. In Form Sections Path, select **Id → IntakeFormSections**.
    7. To show the required sections together, select **Group required sections**.
    8. To show required and optional labels for sections, select **Indicate if the section is required or optional**.
3. Add the Form Review component to the record page.
    1. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
    2. Click the newly added tab, and in the Tab Label dropdown list, select **Custom**.
    3. In Custom Label, enter Application Review, and then click **Done**.
    4. Select the Form Review tab on the page canvas and drag **Form Review** from the Components list to the tab.
    5. In the properties panel, in Form Section Configuration, select **Intake Form Section**.
    6. In Form Sections Path, select **Id → IntakeFormSections**.
4. Reorder the tabs and set visibility as required.
5. Save your changes and activate the page.

## Add Form Framework Component to Intake Form Section Record Page

1. Create a record page for the Intake Form Section object, or edit or clone an existing page.
    
    See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).
2. Add the Form Section component to the record page.
    1. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
    2. Click the newly added tab, and in the Tab Label dropdown list, select **Custom**.
    3. In Custom Label, enter Form Section, and then click **Done**.
    4. Select the Form Section tab on the page canvas and drag **Form Section** from the Components list to the tab.
    5. In the properties panel, in Form Section Configuration, select **Intake Form Section**.
    6. Select a render method.
        
         
        | Method | Description |
        | --- | --- |
        | View if Submitted | Show the sections that aren’t submitted in edit mode, and the sections that are submitted in view mode. A section is considered submitted when the Submitted field on the corresponding intake form section is selected. |
        | Edit | Show the section in edit mode regardless of the submission status. |
        | View | Show the section in view mode regardless of the submission status. |
3. Save your changes and activate the page.

## Add Form Framework Components to Application Detail Page

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your career site.
3. Click the ![The Pages icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/Pages_icon.png) icon, and then select the **Application Detail** page.
4. Add a new tab.
    1. Select the **Tab Layout** component.
    2. In the properties panel, click **Add**.
    3. Click the new tab, and enter Application Overview as its name.
    4. Save your changes.
    5. Similarly, add an Application Review tab.
5. Click ![The Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and then drag the **Form Overview** component to the Application Overview tab.
6. In the properties panel, in Form Section Configuration, select **Intake Form Section**.
7. In Form Sections Path, select **Id → IntakeFormSections**.
8. To show the required sections together, select **Group required sections**.
9. To show required and optional labels for sections, select **Indicate if the section is required or optional**.
10. Click ![The Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and then drag the **Form Review** component to the Application Review tab.
11. In the properties panel, in Form Section Configuration, select **Intake Form Section**.
12. In Form Sections Path, select **Id → IntakeFormSections**.
13. Preview and publish the site.
14. Similarly, add a Application Review tab and the Form Review component to the Application Detail page on your employee site.

## Add Object Pages for Intake Form Section

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your career site.
3. Click the ![The Pages icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/Pages_icon.png) icon, and then select **New Page**.
4. Select **Object Pages**.
5. Search for and select **Intake Form Section**, and then click **Create**. If prompted, click **Create** again.
6. On the Intake Form Section Detail page, remove the Record Banner and Record Information Tabs components.
7. Click ![The Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png) icon, and then drag the **Form Section** component to the content area of the canvas.
8. In the properties panel, in Form Section Configuration, select **Intake Form Section**.
9. Select a render method.
    
     
    | Method | Description |
    | --- | --- |
    | View if Submitted | Show the sections that aren’t submitted in edit mode, and the sections that are submitted in view mode. A section is considered submitted when the Submitted field on the corresponding intake form section is selected. |
    | Edit | Show the section in edit mode regardless of the submission status. |
    | View | Show the section in view mode regardless of the submission status. |
10. Preview and publish the site.