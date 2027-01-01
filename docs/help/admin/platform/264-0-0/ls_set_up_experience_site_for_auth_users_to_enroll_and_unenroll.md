---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7575034b50628a6cc295a66056a4304bede13ff40a28d76f991030f7128b2fe0
title: Set Up Experience Site for Authenticated External Users for Enrollment and Unenrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_experience_site_for_auth_users_to_enroll_and_unenroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_experience_site_for_auth_users_to_enroll_and_unenroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d249d81a331537c3e200c6097f944026807f8c5ad8a7a86b6d1a5931ac1427
description: Create an experience site that your authenticated external users (customers and partners) can use to enroll to and unenroll from the group service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Experience Site for Authenticated External Users for Enrollment and Unenrollment

Create an experience site that your authenticated external users (customers and partners) can use to enroll to and unenroll from the group service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39368e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 "><a name="ls_set_up_experience_site_for_auth_users_to_enroll_and_unenroll__ul_lnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_auth_users_to_enroll_and_unenroll__ul_lnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 "><a name="ls_set_up_experience_site_for_auth_users_to_enroll_and_unenroll__ul_mnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_auth_users_to_enroll_and_unenroll__ul_mnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 ">To run a flow in an Experience Builder site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39368e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. Create an Experience Cloud Site.
    
    See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).
2. In the builder, create a custom page with public access.
    
    See [Create Custom Site Pages with Experience Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.community_builder_create_page.htm&type=5).
3. Add the configured Enroll or Unenroll Service Appointment Attendees flow to the experience site. See [Configure the Enroll and Unenroll Service Appointment Attendees Flow for Experience Site Setup](https://help.salesforce.com/s/articleView?id=platform.ls_configure_enroll_and_unenroll_svc_appt_attnd_flow_for_exp_site_setup.htm&release=264.0.0&type=5 "To create experience site URLs for group appointment enrollment and to send emails to your users when they enroll to a group appointment, configure the Enroll and Unenroll Service Appointment Attendees flow.").
4. Add the My Appointments component to a new page.
    1. Open the Pages menu on the top toolbar, and then click **New Page**.
    2. Click **Standard Page**, and then click **New Blank Page**.
    3. Select a layout, and then click **Next**.
    4. Enter a name, such as My Appointments and a URL, such as my-appointments.
    5. Enter an API Name, and then click **Create**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note If you don’t specify an API name, Salesforce assigns one by using the name that you entered. You can find the name used in the properties of the page.
    6. In the Builder, click **Components** ![components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_exp_site_components_icon.jpg), and then drag the **My Appointments** component onto your page.
5. To list upcoming group appointments, create another custom page, and then add the runtime\_appointmentbooking:upcomingGroupAppts component to the page.
6. Save your changes and publish them.

#### See Also

- [Navigation Menu](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US)