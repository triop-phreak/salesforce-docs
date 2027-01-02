---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd2a4871635ef72c74e8c10161405756e6b397a0d67546b9e25a0e29dd54c105
title: Tableau Cloud Manager Authentication
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/en-us/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1cc644e53d33c924b0fc013bc74a733949645c83d89888821010deea7fee94a
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Skip to main content](#main-content)

# Tableau Cloud Manager Authentication

Authentication refers to the options for how TCM cloud administrators can sign in to Tableau Cloud Manager (TCM), and how they access it after signing in the first time. Authentication verifies a user's identity.

TCM supports multiple authentication types, which you can configure on the **Settings** page. The configuration steps discussed in this topic are limited to TCM, with site admins configuring site authentication separately.

## Supported authentication types

Tableau Cloud Manager (TCM) supports the following authentication types:

- **SSO:** If you enable external authentication on TCM, you can select which users you want to sign in by using external credentials and which to use Tableau credentials. You can allow Tableau with MFA and one external provider on TCM, but each user must be set to use one or the other type. You can configure user authentication options on the Users page. For more information, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm).
    
    - **Google:** If your organization uses Google applications, you can enable TCM to use Google accounts for single sign-on (SSO) with MFA using OpenID Connect (OIDC). When you enable Google authentication, users are directed to the Google sign-in page to enter their credentials, which are stored with Google.
    - **OpenID Connect (OIDC):**You can enable SSO through generic OIDC. To do this, you use a third-party identity provider (IdP) with MFA, and configure the site to establish a trust relationship with the IdP. When you enable OIDC, users are directed to the IdP's sign-in page, where they enter their SSO credentials, already stored with the IdP. **Note:** Enabling OIDC authentication for TCM requires a separate setup and app integration from Tableau Cloud.
    - **Salesforce:** If your organization uses Salesforce, you can enable TCM to use Salesforce accounts for single sign-on (SSO) with MFA using OpenID Connect (OIDC). When you enable Salesforce authentication, users are directed to the Salesforce sign-in page to enter their credentials, which are stored and managed in Salesforce.
    - **Security Assertion Markup Language (SAML):** Finally, another way to use SSO is through SAML. To do this, you use a third-party identity provider (IdP) with MFA, and configure the site to establish a trust relationship with the IdP. When you enable SAML, users are directed to the IdP's sign-in page, where they enter their SSO credentials, already stored with the IdP. **Note:** Enabling SAML authentication for TCM requires a separate setup and app integration from Tableau Cloud.
- **Tableau with MFA:** The built-in and default authentication type. It requires users to provide their Tableau ID (username and password stored with TCM) and an MFA verification method, such as an authenticator app or security key, to confirm a user's identity. For more information about supported MFA methods, see [Multi-Factor Authentication and Tableau Cloud](https://help.tableau.com/current/online/en-us/to_security_mfa.htm).

> [!IMPORTANT]
> 
> In addition to the authentication requirements described above, we recommend that you dedicate a cloud administrator account that is configured for **Tableau with MFA** authentication. If you encounter an issue, a dedicated **Tableau with MFA** account helps ensure that you have access to TCM.

## Authentication requirements

Regardless of the authentication type you configure, multi-factor authentication (MFA) is the default and mandatory authentication method when accessing TCM. MFA ensures that users provide an additional verification method beyond their primary credentials, significantly enhancing sign-in security and protecting your organization's data.

### Implementing MFA

Multi-factor authentication (MFA) is a multi-step sign-in process that requires users to provide more than just a password to access their accounts. MFA can be implemented in one of two ways:

- **Single sign-on (SSO) and MFA (recommended method):** To satisfy the MFA requirement, enable MFA with your Google, OIDC, Salesforce, or SAML identity provider (IdP).
- **Tableau with MFA (alternative method):** If you don't work directly with an SSO IdP, you can instead enable a combination of 1) Tableau with MFA credentials, which are stored with Tableau, and 2) an additional verification method before cloud administrators access TCM. We also recommend that users set up recovery codes as a backup verification method for emergency cases only. For more information, see [Multi-Factor Authentication and Tableau Cloud](https://help.tableau.com/current/online/en-us/to_security_mfa.htm).

### Step 1: Configure authentication for Tableau Cloud Manager

To configure authentication in Tableau Cloud Manager (TCM), follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to the Settings page.
3. Under Authentication types, select Enable an additional authentication method.
4. From the dropdown menu, select your preferred authentication type.
    
    ![](/tableau/current/en-us/online/en-us/Img/tcm_auth_type.png)
5. Click Save Changes.

### Step 2: Assign authentication to cloud administrators

After configuring TCM authentication, you can assign the authentication method to cloud administrators on the Users page. For more information about changing other user details, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm).

To assign authentication, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to the Users page and select the users to modify.
    
    **Note:** You can select up to 50 users at a time. To modify more than 50 users, import a CSV file containing the desired changes. For more information about modifying users in bulk, see [Bulk import users](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm#bulk-import-users).
3. Select Actions > Site Membership.
4. Select an authentication method from the Authentication for Tableau Cloud Manager dropdown menu.
    
    ![](/tableau/current/en-us/online/en-us/Img/tcm_auth_admin.png)
    
    **Note:** If an authentication type other than Tableau with MFA has been configured for TCM authentication, TCM will default to using the non-default authentication type when adding a new Tableau Cloud administrator. This can be changed at any time from the Authentication for Tableau Cloud Manager dropdown in the Site Membership dialog pictured above.
5. Click Save.

## Manage Tableau with MFA

As a TCM cloud administrator, you can manage your Tableau with MFA verification methods in TCM, and reset the Tableau with MFA verification methods for other cloud administrators and users on sites across the tenant.

### Manage your verification methods

You can manage your Tableau with MFA verification methods from your My Account Settings page. After clicking the Manage MFA Verification Methods link, you can add or remove additional verification methods, including adding recovery codes.

**Important:** We strongly recommend that you register the Recovery Codes option to help avoid being locked out of the tenant. Recovery codes should be used in emergency cases only.

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. In the upper-right corner of the page, click your profile, and select My Account Settings.
3. Under Account, click Manage MFA Verifications Methods.

![A curved arrow points to a list of verification methods.](/tableau/current/en-us/online/en-us/Img/mfa_manage_methods_tcm.png)

### Reset verification methods

As a cloud administrator, you're responsible for users across the sites on the tenant. As part of your management capabilities, you can reset the MFA verification methods for other cloud administrators, site admins, and site users on the tenant.

If a user is locked out of the tenant or site, reset their Tableau with MFA verification methods to enable access back to the site or tenant. Review the table below to determine next steps.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Your role</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Target user</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Target membership</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Can reset MFA?</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reason or next steps</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">TCM&nbsp;cloud administrator</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">TCM cloud administrator</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Same tenant</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reset verification methods from the TCM <span class="uicontrol">Users</span> page. For more information, see <a href="#reset-mfa-users" class="xref">Reset verification methods for users on your tenant</a> below.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Different tenants</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For security purposes, cloud administrators can't reset verification methods for multi-tenant users. For more information, see <a href="#reset-mfa-multi-tenant-users" class="xref">About resetting verification methods for users on multiple tenants</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Site admin or site user</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Single or multiple sites, same tenant</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Reset verification methods from the TCM <span class="uicontrol">Users</span> page. For more information, see <a href="#reset-mfa-users" class="xref">Reset verification methods for users on your tenant</a> below. </p>
                                <p><b>Note:</b> If resetting the verification method for a site-level user who is also a cloud administrator, this process resets Tableau with MFA verification methods for the sites they belong to and TCM.
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Multiple sites, different tenants</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For security purposes, cloud administrators can't reset verification methods for multi-tenant users. For more information, see <a href="#reset-mfa-multi-tenant-users" class="xref">About resetting verification methods for users on multiple tenants</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Only TCM&nbsp;cloud administrator on tenant</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Yourself</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Single tenant</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contact your Tableau Support. To contact Tableau Support, follow the steps described in the <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">How to Create a Case on Salesforce Help</a> knowledge article.</td>
                        </tr>
                    </tbody>
                </table>

#### Reset verification methods for users on your tenant

You can reset the Tableau with MFA with Tableau verification methods from the Users page in TCM to enable cloud administrators, site admins, or site users to regain access to TCM or sites on your tenant.

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Go to the Users page and navigate to the user who needs to regain access to TCM or sites.
3. From the Actions menu, select Reset MFA Verifiers.
4. In the Reset MFA Verifiers dialog box, click the Reset MFA Verifiers button.
    
    **Notes:**
    
    - As a reminder, the option to reset the verification methods is available only when _any_ of the following conditions are true:
        
        - The user belongs to one or more sites under the same TCM tenant.
        - The cloud administrator belongs to only one TCM tenant.
    - If resetting the verification method for a site-level user who is also a cloud administrator, this process resets Tableau with MFA verification methods for the sites they belong to and TCM.

#### About resetting verification methods for users on multiple tenants

As a security best practice, you must contact Tableau Support to reset the MFA with Tableau verification methods for cloud administrators that belong to multiple tenants or for users who belong to sites across multiple tenants.

To contact Tableau Support, follow the steps described in the [How to Create a Case on Salesforce Help](https://help.salesforce.com/s/articleView?id=000393090&type=1) knowledge article.

## Configure authentication for Tableau Cloud sites

Site authentication is configurable only by site admins directly at the site level. If you're a cloud administrator, you must also have site admin privileges to change authentication settings.

To modify site authentication, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to the Sites page.
3. Click the ellipsis icon (**...**) next to the site you want to modify.
4. From the Actions menu, select Authentication Type to redirect to the site's authentication settings. For more information about configuring site authentication as a site admin, see [Authentication](https://help.tableau.com/current/online/en-us/security_auth.htm).

If you're not a site admin, a dialog is displayed with instructions on how to assign the necessary role. You must be a site admin with the Site Administrator Explorer or Site Administrator Creator role to proceed with configuring site authentication.

![](/tableau/current/en-us/online/en-us/Img/tcm_auth_site_permission.png)

### Assign user authentication for site users

As a cloud administrator, you can't directly configure site authentication settings. However, if multiple authentication methods are set up on the site, you can modify a user's authentication to a site on the Users page of Tableau Cloud Manager. For more information, see [Manage users' site membership](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm#manage-site-membership).