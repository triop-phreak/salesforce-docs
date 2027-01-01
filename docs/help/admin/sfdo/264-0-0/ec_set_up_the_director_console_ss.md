---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77703d65ef37f6862fb97883ee88e3d325cc5f35ae841e677ff489256c3b595f
title: Set Up the Director Console for Student Success
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_the_director_console_ss.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_ss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e24fb8b75b1e5b710755671437b0aa8923712063fd2efe8648dbdf36951e3c22
description: Create a home page for the Student Success app, where a director can create programs and benefits, assign advisors, view analytics dashboards for student success, view institutional Key Performance Indicators (KPIs), and more.
products:
  - Education
release: "264"
---
# Set Up the Director Console for Student Success

Create a home page for the Student Success app, where a director can create programs and benefits, assign advisors, view analytics dashboards for student success, view institutional Key Performance Indicators (KPIs), and more.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45539e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45539e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45539e81 ">To set up the Director Console for Student Success:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d45539e84 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics for
                Education Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create a Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_ss.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to create a director console home page for the Student Success app.
- **[Add Components to the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_ss.htm&release=264.0.0&type=5)**  
    Configure Lightning web components on your Director Console home page for Student Success.
- **[Activate the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_ss.htm&release=264.0.0&type=5)**  
    Activate your home page and assign the home page to the profiles that you want to have access.

## Create a Home Page

Use Lightning App Builder to create a director console home page for the Student Success app.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Home Page** and then click **Next**.
4. In the Label field, enter Director Console and then click **Next**.
5. Select **Standard Home Page** and click **Finish**.

Now that you created your home page, add components to the console.

## Add Components to the Home Page

Configure Lightning web components on your Director Console home page for Student Success.

![Director console for Student Success](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/directorconsole_studentsuccess.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You must customize some tabs when you replicate this template. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5).

- Drag the **CRM Analytics Dashboard** component (1) to the top section.
    - In the component properties to the right, for Dashboard, select **Student Success**. If you can't select a dashboard, make sure that Education Analytics is set up. See [Set Up the Education Analytics App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_education_analytics_app.htm&release=264.0.0&type=5 "Configure Education Analytics in Education Cloud to monitor institutional health and get insights from dashboards and key performance indicators.").
- Drag the **Tabs** component (2) below the dashboard component.
    - Add the custom tabs Students, Open Alerts, and Advisors.
    - Drag the **CRM Analytics Dashboard** component to the Students tab, and select Dashboard as **Education Students Without Success Team**.
    - Drag the **CRM Analytics Dashboard** component to the Open Alert tab, and select Dashboard as **Education Directors Open Alerts**.
    - Drag the **CRM Analytics Dashboard** component to the Advisors tab, and select Dashboard as **Education Advisors List**.
- Drag the **Tabs** component (3) to the sidebar on the right of the page.
    - Add the custom tabs Upcoming Events and Due Tasks.
    - Add the **Today's Events** component to the Upcoming Events tab.
    - Add the **Today's Tasks** component to the Due Tasks tab.

After you add the components, save your changes and move on to the next section.

## Activate the Home Page

Activate your home page and assign the home page to the profiles that you want to have access.

1. Click **Activate**.
2. Select **App and Profile**.
3. Click **Assign to Apps and Profiles**.
4. For Lightning Apps, select **Student Success** and click **Next**.
5. For Profiles, select the profiles that you want to have access to the home page and click **Next**.