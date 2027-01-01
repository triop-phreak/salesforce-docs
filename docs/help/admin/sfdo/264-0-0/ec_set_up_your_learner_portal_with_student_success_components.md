---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e9f7920892054b48ceaa372ecd2b1d137cc2fe8160f83cfeedd1f9087512ef7
title: Set Up Your Learner Portal with Student Success Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_your_learner_portal_with_student_success_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_learner_portal_with_student_success_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0cca06d9cdfd48494efbc57b88ef56c32adf2a54069cecc8fa8ed3d01ce671
description: Use Experience Builder to add student success components to your learner portal, and then configure them.
products:
  - Education
release: "264"
---
# Set Up Your Learner Portal with Student Success Components

Use Experience Builder to add student success components to your learner portal, and then configure them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94646e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94646e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94646e74 ">To set up your learner portal with student success components:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94646e77 ">
            <p>Education Cloud Full Access </p>
            <p>AND</p>
            <p>Create and Set Up Experiences</p>
            <p>AND</p>
            <p>View Setup and Configuration</p>
            <p>AND</p>
            <p>OmniStudio Admin</p>
            <p>AND</p>
            <p style="margin-bottom:0;">OmniStudio User</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, first enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleview?id=experience.networks_enable.htm&type=5). Also make sure that you're a member of the site, either as a Salesforce admin, or an experience admin, publisher, or builder.

1. From Setup, in the Quick Find box, enter All Sites,and then select **All Sites** under Digital Experiences.
2. Click **New**.
3. Select the **Education Portal** template.
4. Click **Get Started**.
5. Provide a name for the site, and then click **Create**.
6. Under My Workspaces, click **Builder**.
7. Remove components that aren’t necessary.
8. Add and configure an advisor profile page:
    1. Click the Page Properties icon on top, and select **\+ New Page**.
    2. Select **Standard Page**, and then choose a preferred layout for the page.
    3. Enter a name and URL, enter API Name as AdvisorProfile, and save your changes. Alternatively, use the `AdvisorPageName` variable to call a custom page.
    4. Click **Components** on the top left, find and select the **Flexcard** component and drag it to the new page.
    5. On the flexcard's properties on the right pane, enter the name EDUStudentAdvisorProfile and enter the exposed attributes as {"StaffId": "{!StaffId}"}.
9. Add and configure a success teams page:
    1. Click the Page Properties icon on top, and select **\+ New Page**.
    2. Select **Standard Page**, and then choose a preferred layout for the page.
    3. Enter Success Teams as the name, enter a URL, and then save your changes. Alternatively, use the `SuccessTeamPageName` variable to call a custom page.
    4. Drag the **Tabs** component to the page, and then use the properties pane to add the custom tabs Assigned to Me and Additional Support.
    5. Drag the **Flexcard** component to the Assigned to Me tab, and in the properties, enter EDUStudentSuccessTeamsAssignedToMe as the name.
    6. Drag the **Flexcard** component to the Available to Everyone tab, and in the properties, enter EDUStudentSuccessTeamsAvailableToEveryone as the name.
10. Configure a home page for support programs:
    1. Click the Page Properties icon on the top left, and select **\+ New Page**.
    2. Select **Standard Page**, then choose **Flexible Layout** and click **Next**.
    3. Enter a name, URL, and API Name. For example, Program Home, ProgramHome, and ProgramHome respectively.
    4. Click **Create**.
    5. Click **Components** on the top left, find and select the **Flexcard** component and drag it to the new page.
    6. On the flexcard's properties on the right pane, enter the name EDUProgramMgmtProgramHome.
11. Configure an object page for program:
    1. Click the Page Properties icon, and then click **\+ New Page**.
    2. Select **Object Pages**.
    3. Under New Object Pages, select **Program**, and then click **Next**.
    4. Click **Create**.
    5. On the Program Detail page, remove components that aren’t necessary.
    6. Click **Components**, then drag the **Flexcard** component to the new page.
    7. On the flexcard's properties on the right pane, enter the name EDUProgramMgmtProgramOverview.
12. Similarly, configure object pages for program enrollment, action plans, and care plans using these components:
    
    | Component Type | Component Name |
    | --- | --- |
    | Flexcard | EDUProgramMgmtPgmEnrlRecordPage |
    | Other | Action Plan Record Page |
    | Other | Care Plan Record Page |
13. Configure an assessments page:
    1. Click the Page Properties icon on the top left, and select **\+ New Page**.
    2. Select **Standard Page**, then choose **Flexible Layout** and click **Next**.
    3. Enter the name AssessmentView, then enter a URL and save your changes. Alternatively, use the AssessmentPageName field in the EDUProgramMgmtProgramHome and EDUProgramMgmtProgramOverview Flexcards' properties to specify a custom page.
    4. Click **Create**.
    5. Click **Components** on the top left, find and select the **Omniscript for Experience Cloud** component and drag it to the new page.
14. Configure the theme navigation menu:
    1. Click the theme navigation menu to view its settings.
    2. Set the Max Items to Display as required.
    3. Click **Edit Default Navigation**, and then select **Add Menu Item**.
    4. Configure the menu item for success teams:
        
        | Field | Value |
        | --- | --- |
        | Name | Success Teams |
        | Type | Site Page |
        | Page | Success Teams |
    5. Similarly, create a menu item for programs with these values:
        
        | Field | Value |
        | --- | --- |
        | Name | Programs |
        | Type | Site Page |
        | Page | Program Home |
    6. Save your changes.
15. Configure the home page sidebar:
    1. On the home page, drag the **Tabs** component to the sidebar and add the custom tabs Success Teams, Appointments, and Care Plans.
    2. Drag a **Flexcard** component to each tab, and configure them: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d94646e500">Tab</th>
                <th class="slds-cell-wrap" scope="col" id="d94646e502">Flexcard Name</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="Tab" headers="d94646e500">Success Teams</td>
                <td class="slds-cell-wrap" data-label="Flexcard Name" headers="d94646e502">EDUStudentRecentlyAssignedSuccessTeam</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Tab" headers="d94646e500">Appointments</td>
                <td class="slds-cell-wrap" data-label="Flexcard Name" headers="d94646e502">EDUStudentMyAppointmentsHeader<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> When a user clicks <strong class="uicontrol">Schedule Appointment</strong>, the workflow to create an appointment appears as a popup. Alternatively, use the Appointments page available with the Education Applicant Portal template.</div>
                    </div>
                  </div>

                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Tab" headers="d94646e500">Care Plans</td>
                <td class="slds-cell-wrap" data-label="Flexcard Name" headers="d94646e502">EDUStudentRecentlyAssignedCarePlan</td>
              </tr>
            </tbody></table>
    3. Drag the **My Appointments** component below the flexcard on the Appointments tab.
16. Apply additional customizations as required, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_designer_overview.htm&type=5).