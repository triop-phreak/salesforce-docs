---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b12f8b31ab1e3b01c6e17d45584d56fb1a0065f99665f2297d851638cfeaf361
title: Generate a Temporary Verification Code for MFA Logins to Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_temp_id_verification_code_generate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_temp_id_verification_code_generate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6445b09519de75f7f1b16ff3342a2bf88876f81c42233320d7bf4bbb2db150d
description: If a user forgets or loses the identity verification method that they use for multi-factor authentication (MFA), generate a temporary verification code so they can log in while you sort out the issue. You can control how long codes are valid, up to 24 hours. A user can log in multiple times with their code until it expires. Temporary verification codes are valid for MFA only. They can’t be used for device activation, when a user must verify their identity because they’re logging in from an unrecognized browser or app.
products:
  - Security
release: "264"
---
# Generate a Temporary Verification Code for MFA Logins to Salesforce Orgs

If a user forgets or loses the identity verification method that they use for multi-factor authentication (MFA), generate a temporary verification code so they can log in while you sort out the issue. You can control how long codes are valid, up to 24 hours. A user can log in multiple times with their code until it expires. Temporary verification codes are valid for MFA only. They can’t be used for device activation, when a user must verify their identity because they’re logging in from an unrecognized browser or app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30451e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30451e56 ">To generate a temporary verification code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30451e56 ">Manage Multi-Factor Authentication in User Interface</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Users**.
2. Select the name of the user who needs a temporary verification code.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note Click the user's name directly. Don't click **Edit**— it brings up a different view that doesn't have the option to generate a code.
    
    ![User list view with user's full name selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/employee_user_list_view.png)
3. Find Temporary Verification Code, then click **Generate**.
    
    ![User detail page with temporary verification code option highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/user_detail_page_temporary_code.png)
    
    If you don’t already have a session with a high-assurance security level, Salesforce prompts you to verify your identity.
4. Set a code expiration time from 1 to 24 hours, then select **Generate Code**.
5. Give the code to your user. Tell your user to go to the Salesforce login page and enter their username and password. Salesforce then prompts the user to enter the verification code.
6. Select **Done**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)
    
    Important After selecting **Done**, you can’t return to view the code again, nor is the code displayed anywhere in the user interface.

Keep these considerations in mind when issuing temporary verification codes.

- A user can log in with the same code as often as needed until the code expires.
- Each user can have only one temporary verification code at a time.
- If a user forgets or loses a code before it expires, you can manually expire the old code and generate a new one.
- You can generate up to six codes per hour for each user.
- You can’t generate a code for an inactive user.

#### See Also

- [Expire an MFA Temporary Verification Code for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_temp_id_verification_code_expire.htm&release=264.0.0&type=5 "Expire a user’s temporary verification code when the user no longer needs it for multi-factor authentication (MFA).")