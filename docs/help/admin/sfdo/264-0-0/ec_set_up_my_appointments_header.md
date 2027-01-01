---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbb4abe7acc8010ab4b65fa26dc51260c4e0dbe86cbfa32e9a24dd9abf9b5016
title: Set Up My Appointments Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_my_appointments_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_my_appointments_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a0c29bf473f2a799818cec79e092eefd40b3e391642814ea684e801b94d4f3
description: Set up the My Appointments Header Lightning web component on your learner portal so students can schedule appointments.
products:
  - Education
release: "264"
---
# Set Up My Appointments Header

Set up the My Appointments Header Lightning web component on your learner portal so students can schedule appointments.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17010e76">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17010e79">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17010e76 ">To set up My Appointments Header:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17010e79 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, set field-level security access to the fields that are necessary for portal users to book appointments. See [Set Field-Level Security for Portal Users](https://help.salesforce.com/s/articleView?id=sfdo.ec_update_portal_user_perms_appt.htm&release=264.0.0&type=5 "Create a permission set that gives portal users read and edit access to the fields that they need to book appointments.").

1. [Set up Salesforce Scheduler for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_scheduler.htm&language=en_US).
2. Set up My Appointments Header on your learner portal:
    1. In Setup, find and select **All Sites**.
    2. Create or select a site. See [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&language=en_US).
    3. Click **Components**, and then drag My Appointments Header to your preferred location on the page.
    4. Apply other customizations as necessary, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).
3. If present, select the My Appointments component and delete it.