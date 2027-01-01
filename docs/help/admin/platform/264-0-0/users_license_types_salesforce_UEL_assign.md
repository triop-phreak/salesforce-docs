---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1def07ce125570d483e7d7f4938ef3332453e676b2893cc74aaee79b06a08c7b
title: Assign the Unified Employee License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_salesforce_UEL_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_UEL_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7739dbe62e9dfddaf1720d7f99ec1b7a9b87b6d6ab55589ad833791a0e6e5088
description: To assign the Unified Employee license to employee (internal) users, complete each step provided here. For employee users who access employee agents in Slack, complete the extra Slack configuration steps. For employee users who access HR Service or IT Services, follow the Service Cloud configuration steps linked at the end of this topic.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Assign the Unified Employee License

To assign the Unified Employee license to employee (internal) users, complete each step provided here. For employee users who access employee agents in Slack, complete the extra Slack configuration steps. For employee users who access HR Service or IT Services, follow the Service Cloud configuration steps linked at the end of this topic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28300e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">To manage profiles and to log in as a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">To view user licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28300e74 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
                  site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before completing these steps, check that your Salesforce org has the Unified Employee license. If employee users access employee agents in Slack, make sure that your Salesforce org also has the Agentforce Platform User permission set license. For more information about viewing licenses, see [View Your Org’s User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_view.htm&release=264.0.0&type=5 "You can view your active licenses through either the Company Information page in Setup, or the Digital Wallet License Utilization tab.")

Designate users who are receiving this license as employee (internal) users to enhance their overall experience. For example, the employee user retains access to a case when case ownership changes. This access includes viewing and adding to the case’s public comments and feed. For more information, see [When to Use an Internal or External License](https://help.salesforce.com/s/articleView?id=platform.users_internal_external_license_types.htm&release=264.0.0&type=5 "The Salesforce platform supports multiple use cases and stakeholders, such as employees, partners, brokers, and end customers. Salesforce has built purpose-driven applications and licenses to account for the differences in features, user experiences, sharing requirements, data security, and the needs of various roles. Learn about the various use cases and available licenses to make informed license purchasing decisions.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note With the exception of the Identity user profile, all standard user profiles are restricted from being changed to a Unified Employee profile.

## Step 1: Build and Publish Experience Cloud Sites for Employee Users

As your first step, build and publish the Experience Cloud site for your employee users, making sure to complete these required steps:

- Site login to authenticate employee users automatically through your Salesforce org.
- Welcome email for employee users to customize their site login credentials.
- Site user profiles and permission sets to enforce a site membership policy. This policy enables any employee user with the assigned user profile or permission set access to the site.
    
    For more information about user profiles and permission sets, see [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&release=264.0.0&type=5 "Profiles define default settings for users. When you create users, you assign a profile to each one.").

1. [Enable digital experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US) for your Salesforce org.
2. [Create the Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) for your employee users to access.
3. Enable employee users to log in directly to the site without extra authentication steps.
    1. From Setup, in the Quick Find box, enter All Sites, then select **All Sites**. Next to your site, click **Workspaces.**
    2. From Administration, click **Login & Registration**.
    3. Under Login Page Setup, select a login page type, then select **Allow Employees to log in directly to an Experience Cloud site**.
        
        ![Login & Registration tab showing preference as selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_license_types_UEL_allow_users_to_login_to_sites.png)
    4. Continue setting up your site’s login and registration settings. See [Customize Login, Self-Registration, and Password Management for Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_customize_login.htm&language=en_US).
4. Configure your site’s welcome email that employee users receive after you give them access to the site.
    1. From Administration, click **Emails**.
    2. Under Sender, enter a valid sender name and email address to send the welcome email from.
        
        ![Email tab showing welcome email sender's name and address](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_license_types_UEL_welcome_email.png)
    3. Continue configuring the welcome email for your site. See [Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&language=en_US).
    4. When you receive the site’s email verification message, verify the sender email.
5. Add the applicable Unified Employee license profile or permission set to the site. For more information, see [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&language=en_US).
    1. From Administration, click **Members**.
    2. Add the applicable Unified Employee profile or permission set by selecting that item and clicking **Add**.
        
        ![Members tab showing the Unified Employee profile and permission set added](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_license_types_UEL_profile_perm.png)
6. [Publish](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&language=en_US) and [activate](https://help.salesforce.com/s/articleView?id=experience.networks_publish.htm&language=en_US) your site.

## Step 2: Assign the Unified Employee License to Employee Users

After successfully publishing your Experience Cloud site, your next step is to assign employee users the Unified Employee license. For employee users who access the employee agent in Slack, assign them the required permission set license and permission set detailed in these steps.

1. From Setup, in the Quick Find box, enter Users, then select **Users**.
2. Select **Edit** next to the user who you are assigning the Unified Employee license to.
3. For User License, select **Unified Employee**.
4. If you assigned a Unified Employee user profile to the site’s Member page, assign that same Unified Employee user profile to the user.
    
    ![User settings showing the Unified Employee profile assigned to the user](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_license_types_UEL_user_profile.png)
5. Assign the required permission set licenses.
    1. Click **Permission Set License Assignments**, then click **Edit Assignments**.
    2. Enable the Unified Employee permission set license.
    3. To grant the employee user access to Agentforce capabilities, enable the Agentforce Platform User license. This license is required for employee users with the Unified Employee license who use the employee agent in Slack.
    4. Save the permission set license assignments.
        
        ![User settings with Unified Employee permission set licenses assigned](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_license_types_UEL_perm_set_licenses.png)
6. If you assigned permission sets to the site’s Member page, assign the same permission sets to the user.
    1. Click **Permission Set Assignments**, then click **Edit Assignments**.
    2. Add the Unified Employee permission set. For detailed steps, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).
        
        ![User settings showing the Unified Employee permission set assigned](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/user_license_types_UEL_perm_set.png)
    3. To grant the employee user access to the API, create a Unified Employee permission set that is API-enabled. See [Create a Permission Set and Grant API Enabled Access (Optional)](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_api_permset.htm&language=en_US). This permission set is required for employee users with the Unified Employee license who use the employee agent in Slack.
    4. Save the permission set assignments.

For employee users who access employee agents in Slack, make sure that your Salesforce org has Slack integrated. See [Slack Integrations](https://help.salesforce.com/s/articleView?id=slack.slack_integrations.htm&language=en_US).

For employee users who access HR Service or IT Services, complete the license setup specific to Service Cloud. See [Onboard Employees with Unified Employee License](https://help.salesforce.com/s/articleView?id=service.hr_svc_onbrd_emp_with_uel.htm&language=en_US) and [Set Up Employees for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_emp_users.htm&language=en_US)