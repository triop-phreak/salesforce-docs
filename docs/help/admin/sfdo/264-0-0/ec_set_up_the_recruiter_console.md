---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ada11aae6c17f5da08cbf262bf833374840dcf39889eb2125890bcffcc6b434
title: Set Up the Recruiter Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_the_recruiter_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_recruiter_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a70bf787f08d700b3fcc53d1f5f756a76a25905626614556a40881fd46b9465a
description: Create a home page for the Recruitment & Admissions app for recruiters.​
products:
  - Education
release: "264"
---
# Set Up the Recruiter Console

Create a home page for the Recruitment & Admissions app for recruiters.​

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163512e78">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163512e81">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163512e78 ">To set up the Recruiter Console:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d163512e81 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics for
                Education Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The recruiter console is where you can see recruitment analytics, along with daily and upcoming tasks and events.

- **[Create a Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_recruiter_console.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to create a recruiter console home page for the Recruitment & Admissions app.
- **[Add Components to the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_recruiter_console.htm&release=264.0.0&type=5)**  
    Configure Lightning web components on your Recruiter Console home page.
- **[Activate the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_recruiter_console.htm&release=264.0.0&type=5)**  
    Activate your home page and assign the home page to the profiles that you want to have access.

## Create a Home Page

Use Lightning App Builder to create a recruiter console home page for the Recruitment & Admissions app.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Home Page** and then click **Next**.
4. In the Label field, enter Recruiter Console and then click **Next**.
5. Select **Standard Home Page** and click **Finish**.

Now that you created your home page, add components to the console.

## Add Components to the Home Page

Configure Lightning web components on your Recruiter Console home page.

![Recruiter Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/recruiter_console.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You must customize some tabs when you replicate this template. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5).

- Drag the **Education Analytics Dashboard** component (1) to the top section.
    - In the component properties to the right, for Dashboard, select **Recruitment Insights**. If you can't select a dashboard, make sure that Education Analytics is set up. See [Set Up the Education Analytics App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_education_analytics_app.htm&release=264.0.0&type=5 "Configure Education Analytics in Education Cloud to monitor institutional health and get insights from dashboards and key performance indicators.").
- Drag the **Today's Tasks** component (2) to the right column.
- Drag the **List View** component (3) to the right column, below Today's Tasks, and set these items:
    - Object: Select **Event**.
    - Filter: Select **My Upcoming Events**.
    - Number of Records to Display: Enter 2.

After you add the components, save your changes and move on to the next section.

## Activate the Home Page

Activate your home page and assign the home page to the profiles that you want to have access.

1. Click **Activate**.
2. Select **App and Profile**.
3. Click **Assign to Apps and Profiles**.
4. For Lightning Apps, select **Recruitment & Admissions** and click **Next**.
5. For Profiles, select the profiles that you want to have access to the home page and click **Next**.