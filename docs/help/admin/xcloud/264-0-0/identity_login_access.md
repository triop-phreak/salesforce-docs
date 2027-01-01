---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4505f252c499533fa378bae847eadc4613d7ba8717bd8a9fab989bbab127414
title: Login Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identity_login_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identity_login_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32de28f728c888f1522c43c20e4f11748368d4ee51c6fb31c51baa7a77d914df
description: As a Salesforce admin, you can set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user. For example, to help troubleshoot user issues, a support user can log in to a Salesforce org as the user experiencing the problem. You can also configure your org to require users to grant login access to support users or subscribers trying to log in as that user.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Login Access

As a Salesforce admin, you can set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user. For example, to help troubleshoot user issues, a support user can log in to a Salesforce org as the user experiencing the problem. You can also configure your org to require users to grant login access to support users or subscribers trying to log in as that user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>All</strong> Editions </p>
            <p style="margin-bottom:0;">Granting administrator access available in:
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
              <strong>Database.com</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

For security, these measures apply when Salesforce support users, partner support users, and subscribers log in as other users.

- When logged in as another user, a support user or subscriber can’t authorize OAuth data access for the user. For example, if a support user or subscriber logs in as another user, they can’t authorize OAuth access for third-party applications to user accounts. This restriction includes single sign-on.
- A support user or subscriber logged in as another user can’t perform any action that sends email from Salesforce unless that user’s account email has been verified.
- A support user or subscriber can’t switch to another username while logged in as the user. For example, when a support user or subscriber logs in as another user, they are logged out if a different username is selected from the profile menu in Lightning Experience.
- A support user or subscriber logging in as another user must meet multi-factor authentication (MFA) requirements when these conditions are true.
    
    - MFA is enforced for the end user by a permission, session-level policy, or the Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org setting.
    - Multi-Factor Authentication for UI Logins During Log In As is enabled for the org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note The Multi-Factor Authentication for UI Logins During Log In As setting is disabled by default. To enable this setting, contact Salesforce customer support.
    
    For example, Multi-Factor Authentication for UI Logins During Log In As is enabled for your org and a user has the Multi-Factor Authentication for User Interface Logins user permission. When a support user or subscriber logs in as the user, the user must provide the code or approval from a verification method that they’ve registered for their account. Verification methods include authenticator apps, security keys, or temporary identity verification codes. Support users and subscribers with high-assurance sessions always bypass MFA verification during login as.
    
    If Multi-Factor Authentication for UI Logins During Log In As isn’t enabled for the org, the support user or subscriber can log in as the user without the user completing MFA verification. This scenario applies even if the Multi-Factor Authentication for User Interface Logins permission is enabled for the user.
- The support user or subscriber logs in without multi-factor authentication and tries to access a resource that requires a high-assurance session, such as reports. The high-assurance policy of the org determines whether the support user or subscriber can access reports. For more information, see [Modify Session Security Settings](https://help.salesforce.com/articleView?id=admin_sessions.htm&language=en_US).
    
    For example, if the high-assurance policy for the org is set to Block, then the support user or subscriber can’t access reports. If the policy is set to Raise the session to high assurance, the support user or subscriber must provide a second factor to verify identity.

## Configure Login Access

Review these topics to help you in configuring login access for your org.

- **[Log In as Another User](https://help.salesforce.com/s/articleView?id=xcloud.logging_in_as_another_user.htm&release=264.0.0&type=5)**  
    To help troubleshoot user issues, admins can log in to a Salesforce org or Experience Cloud site as the employee user experiencing the problem. Depending on your org settings, the individual user can be prompted to grant login access to an admin.
- **[Control Login Access Policies](https://help.salesforce.com/s/articleView?id=xcloud.controlling_login_access.htm&release=264.0.0&type=5)**  
    Control whether your users are prompted to grant account access to Salesforce admins, and whether users can grant access to publishers.

#### See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)