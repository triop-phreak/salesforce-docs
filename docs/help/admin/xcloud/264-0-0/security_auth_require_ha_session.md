---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47135ab4283a4c96f22232a44aa64b408a2be748435bc47cecabe5acf9560b77
title: Require High-Assurance Session Security for Sensitive Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_auth_require_ha_session.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_auth_require_ha_session.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68789eb8fc69b7589e0518a23a7ce9e827065ea4400f7d049134aa8b807e57ad
description: To secure different setup areas in your org, require a high-assurance level of security for sensitive operations, such as accessing platform encryption and managing IP addresses. You can also block users from accessing these setup areas.
products:
  - Security
release: "264"
---
# Require High-Assurance Session Security for Sensitive Operations

To secure different setup areas in your org, require a high-assurance level of security for sensitive operations, such as accessing platform encryption and managing IP addresses. You can also block users from accessing these setup areas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110016e50">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110016e50 ">To modify session security settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110016e50 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

These settings apply only to users who have user permissions to access these operations. If you require high assurance for sensitive operations and users have a high-assurance session after logging in, they aren’t prompted to verify their identity in the same session. However, if you require step-up authentication, all users must verify their identity after a time period has elapsed. To customize the duration for step-up authentication, use **Step-Up Authentication Period (Minutes)**.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Verification**.
2. Under Session Security Level Policies, raise the session security level to high assurance, or block users.
    
    - Manage Encryption Keys—Controls access to the Platform Encryption page, the Certificate and Key Management Setup page, and the TenantSecret object.
    - Manage Auth. Providers—Controls access to the Auth. Providers page, the User Details Setup page, and the AuthProvider object.
    - Manage Certificates—Controls access to the Certificate and Key Management Setup page, Single Sign-On Settings Setup page, and the Certificate object.
    - Manage Connected Apps—Controls access to the Connected Apps Setup pages and the App Manager Setup page.
    - Manage Data Export—Controls access to the Data Export Setup page.
    - Manage IP Addresses—Controls access to the Network Access Setup page.
    - Manage Login Access Policies—Controls access to the Login Access Policies Setup page.
    - Manage Password Policies—Controls access to the Password Policies Setup page and profile details.
    - Manage Permission Sets and Profiles—Controls access to the Permission Sets and Profile Setup pages and related objects.
    - Manage Roles—Controls access to the Roles Setup page, the UserRole object, and the Role object in Metadata API.
    - Manage Sharing—Controls access to the Sharing Settings Setup page, the SharingRules object, and the CustomObject’s sharingModel field in Metadata API.
    - Manage multi-factor authentication in API—Controls access to the VerificationHistory, TwoFactorInfo, and TwoFactorTempCode objects.
    - Manage multi-factor authentication in User Interface—Controls access to the Identity Verification History Setup page and the VerificationHistory, TwoFactorInfo, and TwoFactorTempCode objects.
    - Manage Users—Controls access to the Users Setup page.
    - Unlock Users and Reset Passwords—Controls permission to reset passwords and unlock users on the Users Setup page.
    - View Health Check—Controls access to the Health Check Setup page.
    - Step-Up Authentication Period (Minutes)—Set how long authentication remains valid. The maximum period is 2 hours.
    
    You can’t block users from accessing the setup areas controlled by the Manage Permission Sets and Profiles or Manage Users settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Reports and Dashboards require [step-up authentication](https://help.salesforce.com/s/articleView?id=xcloud.security_step_up_authentication.htm&release=264.0.0&type=5 "To protect sensitive operations, such as modifying security settings, require users to verify their identity first. For example, require step-up authentication to manage password policies or to edit user details.").

#### See Also

- [Session Security](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_sessions.htm&release=264.0.0&type=5 "After logging in, a user establishes a session with the platform. Use session security to limit exposure to your network when a user leaves the computer unattended while still logged in. Session security also limits the risk of internal attacks, such as when one employee tries to use another employee’s session. Choose from several session settings to control session behavior.")