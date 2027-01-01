---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06b8856827b3648367fd86e147fedbcc92b8f5db6eceb09c5511f82a1dfd2e2f
title: Set Up Experience Site for Modifying Guest Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_experience_site_for_modify_guest_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_experience_site_for_modify_guest_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9be2f0d78485f89be9c6984f3ba88371e487982f6f98feb1596b1cf0d32859da
description: Create an experience site that your authenticated users (prospects) can use to modify their service appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Experience Site for Modifying Guest Service Appointments

Create an experience site that your authenticated users (prospects) can use to modify their service appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42308e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 "><a name="ls_set_up_experience_site_for_modify_guest_appointments__ul_lnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_modify_guest_appointments__ul_lnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 "><a name="ls_set_up_experience_site_for_modify_guest_appointments__ul_mnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_modify_guest_appointments__ul_mnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 ">To run a flow in an Experience Builder site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42308e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. Create an Experience Cloud Site.
    
    See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).
2. In the builder, create a custom page with public access.
    
    See [Create Custom Site Pages with Experience Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.community_builder_create_page.htm&type=5).
3. Add the configured Inbound New Guest Appointment flow to the experience site.
    
    See [Configure the Inbound New Guest Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_configure_inbound_new_guest_appointment_flow.htm&release=264.0.0&type=5 "Assign email notification templates that are sent to the guest users when they create an appointment. The email notification templates include a link that invokes the Modify Guest Service Appointment flow. To invoke the flow, set the URL for the experience site that has the Modify Guest Service Appointment flow added.").
4. Create another custom page and add the configured Modify Guest Service Appointment flow to the experience site.
    
    See [Configure the Modify Guest Service Appointment Flow](https://help.salesforce.com/s/articleView?id=platform.ls_configure_modify_guest_service_appointment.htm&release=264.0.0&type=5 "Assign the confirmation email notification templates that are sent to the guest users when they modify or cancel their appointments. The email notification templates include a link that invokes the Inbound New Guest Appointment flow. To invoke the flow, set the URL for the experience site that has the Inbound New Guest Appointment flow added.").
5. Grant guest users access to the configured flows.
    
    See [Allow Guest Users to Access Flows](https://help.salesforce.com/s/articleView?id=experience.rss_flow_guestuser.htm&type=5&language=en_US).
6. Save your changes and publish them.