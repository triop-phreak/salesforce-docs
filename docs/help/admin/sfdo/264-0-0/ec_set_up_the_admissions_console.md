---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23f508f3a06bd8ddb02e98a22afb6d51d90c475df61aaf991b5b0238ee5b01f1
title: Set Up the Admissions Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_the_admissions_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_admissions_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fc4e5ba6641cf4d7a3b1d2f5fd7a41a68ee8dbed6d61157e523f02526e2dfb9
description: Create a home page for the Recruitment & Admissions app that shows admissions data, reviews, and tasks.
products:
  - Education
release: "264"
---
# Set Up the Admissions Console

Create a home page for the Recruitment & Admissions app that shows admissions data, reviews, and tasks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128030e78">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128030e81">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128030e78 ">To set up the Admissions Console:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d128030e81 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics for
                Education Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The admissions console is where you can see high-level data insights related to the status of applicants for your institution. You can also see the reviews assigned to you, along with your daily and upcoming tasks and events.

- **[Create a Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_admissions_console.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to create an admissions console home page for the Recruitment & Admissions app.
- **[Add Components to the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_admissions_console.htm&release=264.0.0&type=5)**  
    Configure Lightning web components on your Admissions Console home page.
- **[Activate the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_admissions_console.htm&release=264.0.0&type=5)**  
    Activate your home page and assign it to the profiles that you want to have access.

## Create a Home Page

Use Lightning App Builder to create an admissions console home page for the Recruitment & Admissions app.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Home Page** and then click **Next**.
4. In the Label field, enter Admissions Console and then click **Next**.
5. Select **Standard Home Page** and click **Finish**.

Now that you created your home page, add components to the console.

## Add Components to the Home Page

Configure Lightning web components on your Admissions Console home page.

![Admissions Console home page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/admissions_console.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You must customize some tabs when you replicate this template. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5).

- Drag the **Education Analytics Dashboard** component to the top section (1).
    - In the component properties to the right, for Dashboard, select **Recruitment and Admissions Insights**. If you can't select a dashboard, make sure that Education Analytics is set up. See [Set Up the Education Analytics App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_education_analytics_app.htm&release=264.0.0&type=5 "Configure Education Analytics in Education Cloud to monitor institutional health and get insights from dashboards and key performance indicators.").
- Drag the **Tabs** component to the section just below Education Analytics Dashboard. Change the tab names to Ready for Decision and My Reviews (2).
- Click **Ready for Decision**, add the **List View** component, and set these fields (3):
    - For the Object field, select **Individual Application**.
    - For the Filter field, select **Ready for Decision**.
- Click **My Reviews**, add the **List View** component, and set these fields (4):
    - For the Object field, select **Application Review**.
    - For the Filter field, select **My Reviews**.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)
        
        Tip To keep the home page within the window and to avoid scrolling, we recommend that you set the number of records to be shown in the Ready for Decision and My Reviews List View components to a value between 10–15.
- Drag the **Today's Tasks** component to the right column (5).
- Drag the **List View** component to the right column, just below Today's Tasks, and set these items (6):
    - For the Object field, select **Event**.
    - For the Filter field, select **My Upcoming Events**.
    - For the Number of Records to Display field, enter 2.

After you add the components, save your changes and move on to the next section.

## Activate the Home Page

Activate your home page and assign it to the profiles that you want to have access.

1. Click **Activate**.
2. Select **App and Profile**.
3. Click **Assign to Apps and Profiles**.
4. For Lightning Apps, select **Recruitment & Admissions** and click **Next**.
5. For Profiles, select the profiles that you want to have access to the home page and click **Next**.