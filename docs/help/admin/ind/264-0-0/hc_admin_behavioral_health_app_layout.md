---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06af9e27d180761f2ab111ec467329e503f4a38f5fdad009aebb2923ac9c7add
title: Configure the Person Account Page Layout for the Behavioral Health App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_behavioral_health_app_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_behavioral_health_app_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97d7a65eb4e14e9137aad6cfceec1ab784f4beeff7b87d9e85df81aec2c723d3
description: Customize the Person Account record page with content relevant to behavioral health specialists and then set the page as the default person account page for the Behavioral Health app. In the Behavioral Health app, behavioral health specialists can capture clinical notes, verify the member’s insurance plan details, and view clinical service requests and medication statements at a glance.
products:
  - Health
release: "264"
---
# Configure the Person Account Page Layout for the Behavioral Health App

Customize the Person Account record page with content relevant to behavioral health specialists and then set the page as the default person account page for the Behavioral Health app. In the Behavioral Health app, behavioral health specialists can capture clinical notes, verify the member’s insurance plan details, and view clinical service requests and medication statements at a glance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112119e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112119e66 ">To use the Behavioral Health app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112119e66 ">Health Cloud Behavioral Health App permission set</td>

          </tr>
        </tbody>
      </table>

You turn on person accounts when you set up Health Cloud. Person accounts pull information from both Account and Contact fields (including first and last names, and email address) and present it as one record in Health Cloud.

1. Customize the Person Account record page with content relevant to behavioral health specialists.
    1. From Setup, in Object Manager, find and select **Person Account**.
    2. Click **Page Layout**, and then click **Person Account Layout**.
    3. Click **Fields**.
    4. Move Gender and Birthdate to the editable part of the page.
    5. Click **Related List**.
    6. Move Clinical Service Requests, Medication Statements, Member Plans, and Notes to the editable part of the page. The Notes related list is only available if you've already enabled Notes in your org.
    7. Save your changes.
2. Set your customized Person Account page layout as the default for the Behavioral Health app.
    1. From the App Launcher, find and select **Accounts**.
    2. Open any person account record.
    3. Click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/gear_icon.png), and then click **Edit Page**.
    4. Click **Save** and then click **Activation**.
    5. In the Activation: Account Record Page window, go to the App Default tab.
    6. Click **Assign as App Default**.
    7. In the Select Apps window, click **Behavioral Health App**.
    8. Click **Next**, click **Next** again, and then **Save**.

#### See Also

- [Set Up Person Accounts to Represent Health Cloud Members and Patients](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&release=264.0.0&type=5 "Person accounts store information about specific people by combining certain account and contact fields into a single record. In Health Cloud, always model your patients or members as person accounts. You can’t fully use Health Cloud functionality if you don’t model your patients and members as person accounts. We also strongly recommend person accounts for providers who are their own independent entity with practicing rights at a number of locations.")