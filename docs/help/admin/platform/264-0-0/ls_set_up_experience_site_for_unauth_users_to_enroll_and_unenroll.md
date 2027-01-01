---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf523323d457d835a2f8b72ba2a9aa9434e8b93871a3b027a855308a077a832
title: Set Up Experience Site for Unauthenticated Users for Enrollment and Unenrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_experience_site_for_unauth_users_to_enroll_and_unenroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_experience_site_for_unauth_users_to_enroll_and_unenroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90a328a88ada5b0b4b87fe69c0987978e18d57aac31489e5b79d68f2173325b0
description: Create an experience site that your unauthenticated users (prospects) can use to enroll to and unenroll from the group service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Experience Site for Unauthenticated Users for Enrollment and Unenrollment

Create an experience site that your unauthenticated users (prospects) can use to enroll to and unenroll from the group service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7881e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 "><a name="ls_set_up_experience_site_for_unauth_users_to_enroll_and_unenroll__ul_lnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_unauth_users_to_enroll_and_unenroll__ul_lnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 "><a name="ls_set_up_experience_site_for_unauth_users_to_enroll_and_unenroll__ul_mnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_unauth_users_to_enroll_and_unenroll__ul_mnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 ">To run a flow in an Experience Builder site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7881e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. Create an Experience Cloud Site.
    
    See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).
2. In the builder, create a custom page with public access.
    
    See [Create Custom Site Pages with Experience Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.community_builder_create_page.htm&type=5).
3. Add the configured Enroll or Unenroll Service Appointment Attendees flow to the experience site. See [Configure the Enroll and Unenroll Service Appointment Attendees Flow for Experience Site Setup](https://help.salesforce.com/s/articleView?id=platform.ls_configure_enroll_and_unenroll_svc_appt_attnd_flow_for_exp_site_setup.htm&release=264.0.0&type=5 "To create experience site URLs for group appointment enrollment and to send emails to your users when they enroll to a group appointment, configure the Enroll and Unenroll Service Appointment Attendees flow.").
    
    When Email Verification for Guest Users is turned on, unauthenticated users must verify their email address with a one-time password (OTP) before they can enroll or unenroll. Make sure that the flow includes the OTP Validation Flow subflow.
4. Grant guest users access to the configured flows.
    
    See [Allow Guest Users to Access Flows](https://help.salesforce.com/s/articleView?id=experience.rss_flow_guestuser.htm&type=5&language=en_US).
5. Save your changes and publish them.