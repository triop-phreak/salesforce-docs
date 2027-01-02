---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8714a8124f78f86fc80fb0aacaba7214e937eaf84a9bc074e22127a6d9594d14
title: Multi-Factor Authentication and Tableau Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/en-us/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 216f23e076cf716893709e09d8e1778582aaab88964fa5ecb5fdabd2bc1173c5
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Skip to main content](#main-content)

# Multi-Factor Authentication and Tableau Cloud

[As part of the broader Salesforce ecosystem](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), we require you, the site owners, to configure account security mechanisms for you and your users. The way you can enable account security depends on which technologies are available to you in your organization. MFA authentication became a Tableau Cloud requirement beginning February 1, 2022. MFA is an effective tool for enhancing sign-in security and protecting your organization and its data against security threats. For more information, see the [Salesforce Multi-Factor Authentication FAQ](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) in Salesforce Help.

To meet the MFA requirement, you can use your single sign-on (SSO) identity provider (IdP). If you don’t work directly with an IdP, you can enable MFA for Tableau authentication using the Tableau with MFA capability.

**Important:** If you decide to use Tableau with MFA, review this topic in its entirety, especially [Regain site access after being locked out](#mfa_lockedout).

## User accounts and multi-factor authentication

Multi-factor authentication (MFA) is a secure account authentication method that requires users to prove their identity by providing two or more pieces of information (factors) when they sign in to Tableau Cloud. The first factor is the unique information your users know—their usernames and passwords. Other factors are verification methods that users have in their possession, such as an authenticator app, security key, or built-in authenticator.

By enforcing multiple factors when users sign in to Tableau Cloud, MFA makes it more difficult for common threats like phishing attacks and account takeovers to succeed. MFA is an effective tool for enhancing sign-in security and protecting your organization and its data against security threats.

> **Recommended method - SSO with MFA:** If you’re currently using your organization’s SSO IdP with MFA to enhance your security, continue to do so. If not, to satisfy the MFA requirement, configure your site to use SSO and enable MFA with your SSO IdP. You can configure your site users to authenticate with Google, Salesforce, or SAML provider.
> 
> **Alternative method - Tableau with MFA:** If you don’t work directly with an SSO IdP, or if you use TableauID, you can satisfy the MFA requirement by enabling MFA with Tableau authentication. This capability enables an additional step of using a verification method before being successfully authenticated to the site.
> 
> Tableau with MFA supports the following verification methods:
> 
> - Salesforce Authenticator app
> - Third-party time-based one-time passcode (TOTP) authenticator apps, including Google Authenticator, Microsoft Authenticator, and Authy
> - Security keys that support WebAuthn or U2F, such as Yubico YubiKey or Google Titan Security Key
> - Built-in authenticators, including Touch ID, Face ID, and Windows Hello
> - Recovery codes (as backup only)
> 
> **Important:** Security keys that support WebAuthn or U2F and built-in authenticators can't be used when authenticating to Tableau Cloud from Tableau Desktop, Tableau Prep Builder, Tableau Bridge, and Tableau Content Migration Tool. If one of these verification methods have been registered, you (and your users) can register an additional verification method from your My Account Settings page in Tableau Cloud.
> 
> To compare supported verification methods and review usage requirements, see [Verification Methods for Multi-Factor Authentication](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) topic in Salesforce Help.

## Enable MFA with Tableau authentication

If your organization doesn’t work directly with an SSO IdP, you can satisfy the MFA requirement with the default Tableau with MFA authentication. For more information, see [About multi-factor authentication and Tableau Cloud](https://help.tableau.com/current/online/en-us/security_auth.htm#mfa_requirement).

If Tableau hasn't updated your site to require Tableau with MFA yet, follow these steps to enable MFA. You can also see an overview of this process in the [Multi-Factor Authentication Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) video on YouTube.

1. Sign in to Tableau Cloud using your site admin credentials and go to the Users page.
2. Next to the first user listed, do the following:
    
    1. Click the Actions menu, select Authentication, and then select Tableau with MFA.
        
        ![A dialog box with options to authenticate users with or without multi-factor authentication.](/tableau/current/en-us/online/en-us/Img/mfa_option_new_sites.png)
    2. Click Update to save changes.
3. Repeat step 2 for each user listed, including site admins.

After users sign in to Tableau Cloud with their Tableau username and password, they’re prompted to choose a supported verification method. For more information about the user process for registering and managing a verification method, see [Register for multi-factor authentication](https://help.tableau.com/current/online/en-us/to_signin.htm#mfa_register_user).

For an overview of the MFA sign-in experience for Tableau Bridge, tabcmd 2.0, and Tableau REST API, see the [Multi-Factor Authentication: Post Enforcement | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) video on YouTube.

### MFA best practices for site admin accounts

When enabling Tableau with MFA for your users, we recommend the following best practices for your site admin accounts:

- **Register a minimum of two verification methods:** For each site admin account, register at least two verification methods to reduce the risk of being locked out of the site. For example, after you’ve registered a primary verification method, we recommend you add the Recovery Codes option to generate a set of recovery codes as backup.
- **Designate at least one site admin account to manage users and MFA:** Designate at least one site admin-level account (Site Administrator Creator or Site Administrator Explorer) that has permissions to manage users and MFA settings. This redundancy can help prevent admin access delays if another admin is locked out of the site.

### Manage verification methods

You (and your users) can manage verification methods from your My Account Settings page. After clicking the Manage MFA Verification Methods link, you can add or remove additional verification methods, including adding recovery codes.

![A curved arrow points to a list of verification methods.](/tableau/current/en-us/online/en-us/Img/mfa_manage_methods.png)

### About recovery codes - emergency cases only

To help reduce the risk of a locked-out scenario, we recommend you (and your users) add the Recovery Codes option as backup after registering for MFA. Recovery codes, to be used in emergency cases only, allow you to sign in to Tableau Cloud if you don't have access to your usual MFA verification methods. If you add the Recovery Codes option, a list of ten one-time use codes are generated that you can use to sign in to Tableau Cloud.

**Important:** 

- Because the list of codes isn't accessible after you've added the Recovery Codes option, immediately copy and store these codes in a safe and secure location for use in emergency situations.
- Recovery codes aren't intended to be a primary verification method and should be used as **backup** only. Instead, recovery codes are intended for emergency situations only when you don’t have access to your usual MFA verification methods.

### Regain site access after being locked out

**Important:** We strongly recommend that you (and your users) register the Recovery Codes option to help avoid being locked out of your site. Recovery codes should be used in emergency cases only.

If you lose all your usual verification methods, you must have your MFA verification methods reset to regain access to the site. The process for resetting MFA verification methods depends on your role and whether you belong to one or more sites. Review the table below to determine next steps.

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
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Target site membership</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Can reset MFA?</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reason or next steps</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site admin</td>
                            <td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site admin or site user</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Single site</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Yes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reset verification methods from the <span class="uicontrol">Users</span> page. For more information, see <a href="#reset_verifiers" class="xref">Reset verification methods</a> below.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Multiple sites, same tenant</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Site admins can't reset MFA verification methods for multi-site users. Only TCM cloud administrators can reset the verification methods for multi-site users. For more information, see <a href="https://help.tableau.com/current/online/en-us/cloud_manager_auth.htm#reset_mfa" class="xref">Reset verification methods</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Multiple sites, different tenants</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For security purposes, site admins or TCM cloud administrators can't reset the&nbsp;verification methods for users on multiple tenants. For more information, see <a href="#reset_verifiers_multi_tenant" class="xref">About resetting verification methods for users on multiple tenants</a> below.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Only site admin on site</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Yourself</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Single site</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contact your Tableau account manager. For more information see <a href="#reset_verifiers_only_admin" class="xref">Regain site access as the only site admin</a> below. </td>
                        </tr>
                    </tbody>
                </table>

#### Reset verification methods

To enable site access, reset the MFA with Tableau verification methods from the Users page in Tableau Cloud.

**Important:** For security purposes, a site admin can only reset the verification methods of a user that belongs to a single site. However, if you're also a cloud administrator, you can use Tableau Cloud Manager (TCM) [to reset verification methods](https://help.tableau.com/current/online/en-us/cloud_manager_auth.htm#reset_mfa) of users on multiple sites. If you don't meet one of these requirements, you can contact Tableau Support to file a support case to reset a user's verification methods. For more information, see the[How To Create a Case on Salesforce Help](https://help.salesforce.com/s/articleView?id=000393090&type=1) knowledge article.

1. Sign in to Tableau Cloud as a site admin.
2. Navigate to the Users page and select the user who needs to regain access to the site.
3. Click the Actions menu, and select Reset MFA Verifiers.
4. On the user's profile page, click the Settings tab, and then click the Reset MFA Verifiers button.  
    **Note:** To see the Reset MFA Verifiers button, the user's authentication method must be set to Tableau with MFA.
5. After the MFA verification methods have been reset, contact the user and request that they follow the procedure described in [Register for multi-factor authentication](https://help.tableau.com/current/online/en-us/to_signin.htm#mfa_register_user) to register for MFA again.

**Note:** To reset verification methods for users on multiple sites or for Tableau Cloud Manager (TCM) users, see [Reset verification methods](https://help.tableau.com/current/online/en-us/cloud_manager_auth.htm#reset_mfa) for cloud administrators.

#### Regain site access as the only site admin

If you're the only site admin and you lose all your usual MFA with Tableau verification methods, you must contact your Tableau account manager.

To regain access to Tableau Cloud, Tableau must manually confirm your identity and then reset the verification methods. To help ensure a smooth account recovery process, keep the following in mind:

- Tableau might use information from your TableauID profile (on [Tableau.com](http://tableau.com/)) to validate who you are. Therefore, it’s important to keep your profile information, such as phone number, up to date. For more information about editing your TableauID profile, see [Changing your Name, Title or Email Address in the Tableau Community](https://community.tableau.com/s/changing-contact-information) on the Tableau Community site.
- If you have Premium Support and require assistance on a weekend, you can file a Tableau Support case. For more information, see the [Submitting a Case from the Webform](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform) knowledge article.

For more information, see the [Tableau Cloud Reset Authenticator for Tableau ID with Multi-Factor Authentication](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication) knowledge article.

#### About resetting verification methods for users on multiple tenants

As a security best practice, you must contact Tableau Support to reset the MFA with Tableau verification methods for users who belong to sites across multiple tenants.

To contact Tableau Support, follow the steps described in the [How to Create a Case on Salesforce Help](https://help.salesforce.com/s/articleView?id=000393090&type=1) knowledge article.