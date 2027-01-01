---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aed1a86ebecf3aeda0f16f65fa608779477a8ff74270f1fdbd10da0d76e27b4
title: Set Up the Director Console for Recruitment and Admissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_the_director_console_rna.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_rna.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b887e0ba39e5c20c652531f1b23ecaf4a99adf8a408a074e2e712aa90e823c
description: Create a home page for the Recruitment & Admissions app, where a director can see admissions and recruitment analytics, create actionable lists and assign them to staff.
products:
  - Education
release: "264"
---
# Set Up the Director Console for Recruitment and Admissions

Create a home page for the Recruitment & Admissions app, where a director can see admissions and recruitment analytics, create actionable lists and assign them to staff.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15139e78">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15139e81">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15139e78 ">To set up the Director Console for Recruitment
              and Admissions:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d15139e81 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CRM Analytics for
                Education Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create a Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_rna.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to create a director console home page for the Recruitment & Admissions app.
- **[Add Components to the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_rna.htm&release=264.0.0&type=5)**  
    Configure Lightning web components on your Director Console home page for Recruitment & Admissions.
- **[Activate the Home Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_director_console_rna.htm&release=264.0.0&type=5)**  
    Activate your home page and assign the home page to the profiles that you want to have access.

## Create a Home Page

Use Lightning App Builder to create a director console home page for the Recruitment & Admissions app.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **Home Page** and then click **Next**.
4. In the Label field, enter Director Console and then click **Next**.
5. Select **Standard Home Page** and click **Finish**.

Now that you created your home page, add components to the console.

## Add Components to the Home Page

Configure Lightning web components on your Director Console home page for Recruitment & Admissions.

![Director Console](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/director_console.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You must customize some tabs when you replicate this template. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5).

- Drag the **Education Analytics Dashboard** component (1) to the top section.
    - In the component properties to the right, for Dashboard, select **Recruitment and Admissions Insights**. If you can't select a dashboard, make sure that Education Analytics is set up. See [Set Up the Education Analytics App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_education_analytics_app.htm&release=264.0.0&type=5 "Configure Education Analytics in Education Cloud to monitor institutional health and get insights from dashboards and key performance indicators.").

Optionally, you can add the Today's Tasks and List View components:

- Drag the **Today's Tasks** component to the right column.
- Drag the **List View** component to the right column, below Today's Tasks, and set these items:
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