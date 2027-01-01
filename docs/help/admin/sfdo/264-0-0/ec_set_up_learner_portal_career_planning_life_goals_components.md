---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c3b1c0a12de0f9f1ec4f9a8cc21687f2917a48634d09e5ad0bf351a9270e6e4
title: Set Up Your Learner Portal with Career Planning and Life Goals Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learner_portal_career_planning_life_goals_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learner_portal_career_planning_life_goals_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89cc8fca60184e5c4bcb2156ceea8e3cca4d34b74876b6dde27f2d97958e0ef4
description: Use Experience Builder to add the career planning and life goals components to your learner portal, and then configure them.
products:
  - Education
release: "264"
---
# Set Up Your Learner Portal with Career Planning and Life Goals Components

Use Experience Builder to add the career planning and life goals components to your learner portal, and then configure them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159179e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159179e81 ">To set up your learner portal with career planning and life goals
              components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159179e81 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Create and Set Up
                Experiences</p>
              <p>AND</p>
              <p>View Setup and
                Configuration</p>
              <p>AND</p>
              <p>Omnistudio Admin permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, first enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US). Also make sure that you're a member of the site, either as a Salesforce admin, or an experience admin, publisher, or builder.

Here's what the published Careers and Life Goals hub page looks like.

![Career Planning and Life Goals hub on Experience Site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_career_planning_life_goals_hub.png)

## Prepare your Experience Cloud Site

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Do one of these actions:
    1. To create an Experience Cloud site, see [Create an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_education_portal.htm&language=en_US).
    2. To use an existing Experience Cloud site, click **Workspaces** for the site.
3. Under My Workspaces, click **Builder**.
4. Remove components that aren’t necessary.

## Add and Configure an Involvement Groups Page

1. Click the Page Properties icon on top, and select **\+ New Page**.
2. Select **Standard Page**, choose a preferred layout for the page, and then click **Next**.
3. Enter `Involvement Groups` as the name, enter a URL, and click **Create**.
4. On the Involvement Groups page, click the page properties.
5. Copy and save the API name, which you need when configuring the Involvement Groups and Competencies component.

## Create an Involvement Group Record Page

1. Click the Page Properties icon on top, and select **\+ New Page**.
2. Select **Object Pages**.
3. Select **Involvement Group** and click **Create**.
4. Click the Page Properties icon on top, and select the Involvement Group Detail page.
5. Click **Components** on the top left, find and select the **Involvement Group Competencies** component and drag it to the Involvement Group Detail page.
    
    The Involvement Group record page is displayed when you open an involvement group from the Involvement Groups page.

## Add and Configure a View Assessment Page

1. Create or open a view assessment page.
    1. To create a view assessment page, click the Page Properties icon on top, and select **\+ New Page**.
        
        To use an existing Assessment View page, open the page from Page Properties and skip to step 2.
    2. Select **Standard Page**, choose a preferred layout for the page, and then click **Next**.
    3. Enter View Assessment as the name, enter a URL, and click **Create**.
2. Click **Components** on the top left, find and select the **Omniscript for Experience Cloud** component and drag it to the page.
3. On the View Assessment page, click the page properties.
4. Copy and save the API name, which you need when configuring the View Assessment page.

## Add and Configure a Completed Assessment View Page

1. Click the Page Properties icon on top, and select **\+ New Page**.
2. Select **Standard Page**, choose a preferred layout for the page, and then click **Next**.
3. Enter Completed Assessment as the name, enter a URL, and click **Create**.
4. On the Completed Assessment page, click the page properties.
5. Copy and save the API name, which you need when configuring the Completed Assessment page.
6. Click **Components** on the top left, find and select the **Completed Assessment** component and drag it to the page.

## Add and Configure a Career Planning and Life Goals Hub for Students Page

1. Click the Page Properties icon on top, and select **\+ New Page**.
2. Select **Standard Page**, choose a preferred layout for the page, and then click **Next**.
3. Enter Career Planning and Life Goals as the name, enter a URL, and click **Create**.
4. Click **Components** on the top left, find and select the **Tab Layout** component and drag it to the page. Use the properties pane to add the custom tabs: Involvement Groups and Competencies, Goals, and Assessments.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note We recommend these custom tabs, but you can change the names to suit your organization's needs.
5. Click **Components** on the top left, find and select the **Student Competencies** component and drag it to the Involvement Groups and Competencies tab.
6. In the Student Competencies component properties, click **Select** to add Interested, or Acquired, or both in Tabs to Show.
7. Click **Components** on the top left, find and select the **Student Involvement Groups** component and drag it to the Involvement Groups and Competencies tab.
8. In the Student Involvement Groups component properties, add the involvement group page API name that you previously created as the Involvement Groups Page API Name.
9. Click **Components** on the top left, find and select the **Student Goals** component and drag it to the Goals tab.
10. Click **Components** on the top left, find and select the **Assessment Library** component and drag it to the Assessments tab.
11. In the Assessment Library component properties, add the view assessment page API name in API name for Take Assessment Page.
12. Click **Components** on the top left, find and select the **Student Assessments** component and drag it to the Assessments tab.
13. In the Student Assessments component properties, add the view assessment page API name that you previously created as the API name for View Assessment Page.
14. Add the completed assessment page API name that you previously created as the API name for View Completed Assessment Page.

## Add and Configure a Goal Assignment Record Page

1. Click the Page Properties icon on top, and select **\+ New Page**.
2. Select **Object Pages**.
3. Select **Goal Assignment** and click **Create**.
4. Click the Page Properties icon on top, and select the Goal Assignment Detail page.
5. Click **Components** on the top left, find and select the **Related Tasks** component and drag it to the Goal Assignment Detail page.
    
    The Goal Assignment record page is displayed when you open a goal from the Goals tab.

## Configure the Theme Navigation Menu

1. Click the theme navigation menu to view its settings.
2. Set the Max Items to Display as required.
3. Click **Edit Default Navigation**, and then select **Add Menu Item**.
4. Configure the menu item for Career Planning and Life Goals:
    
     
    | Field | Value |
    | --- | --- |
    | Name | Career Planning and Life Goals |
    | Type | Site Page |
    | Page | Career Planning and Life Goals |
5. Save your changes.

Apply additional customizations as required, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).