---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f15283aa1d41954f972597b2c10af1cac01bf87dfb4df05ca5860042cd126b5
title: Enable Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/enable_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.enable_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fdc73c6ca7b61bded1011fdbc7e70997fbf54f5fe6374b033773004625aa8fd
description: Enable your care coordinators to create surveys.
products:
  - Health
release: "264"
---
# Enable Surveys

Enable your care coordinators to create surveys.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220290e58">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220290e58 ">To enable Surveys:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220290e58 ">Customize Applications</td>
          </tr>
        </tbody>
      </table>

Add users to a site. A user must be a member of one or more sites to participate in surveys.

1. Configure Health Cloud to support surveys.
    1. From Setup, in the Quick Find box, enter Survey Settings, and then select **Survey Settings**.
    2. Turn on Surveys.
    3. Select the default community for creating public survey invitations.
    4. To allow survey owners to manage the responses of users, enable **Survey Owners Can Manage Responses**.
2. Save your changes.

- **[Update Sharing Settings for Surveys](https://help.salesforce.com/s/articleView?id=ind.surveys_sharing_settings.htm&release=264.0.0&type=5)**  
    Authorize participants to participate in surveys when they’re invited to do so.
- **[Create Email Invitations for Surveys](https://help.salesforce.com/s/articleView?id=ind.survey_email.htm&release=264.0.0&type=5)**  
    Create a Survey Email Branding configuration to customize the email that patients or members receive when care coordinators invite them to take a survey.
- **[Send Survey Invitations to Patients](https://help.salesforce.com/s/articleView?id=ind.surveys_invitations.htm&release=264.0.0&type=5)**  
    Invite patients to participate in a survey by sending them a link in an email. Create that email using an email template.
- **[Set Feedback Survey Permissions](https://help.salesforce.com/s/articleView?id=ind.surveys_perm_sets.htm&release=264.0.0&type=5)**  
    To enable users to use surveys, provide permission sets and site member access to the survey-related objects.
- **[Give Users Access to Health Cloud Surveys](https://help.salesforce.com/s/articleView?id=ind.give_users_access_to_health_cloud_surveys.htm&release=264.0.0&type=5)**  
    Enable care coordinators to send surveys to patients and other care team members.