---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bef2fad5968867c4ed00bb258cdaaf002034ae3653c72b6a0d663d90a571ba1c
title: Multi-Factor Authentication for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_overview_2fa.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e0780919c204d0c4211d0bcea8067e4d63c20986af16f1bdc07b51a7b0df28e
description: Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password. To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all logins to Salesforce products. MFA is both technically and contractually required. These requirements apply equally to direct logins with a Salesforce username and password and to logins via single sign-on (SSO). Salesforce provides MFA functionality for all Salesforce products.
products:
  - Security
release: "264"
---
# Multi-Factor Authentication for Salesforce Orgs

Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password. To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all logins to Salesforce products. MFA is both technically and contractually required. These requirements apply equally to direct logins with a Salesforce username and password and to logins via single sign-on (SSO). Salesforce provides MFA functionality for all Salesforce products.

![Visual banner for the Multi-Factor Authentication learning map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/mfa-learningmap-main-banner.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a name="security_overview_2fa__image_j31_bn5_dcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_overview_2fa__image_j31_bn5_dcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_start.png" alt="Image of a pin in a circle, indicating the starting point for the MFA learning map"></span>
            </p>
            <p>
              <strong>Get Started</strong>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_learn_about.htm&amp;release=264.0.0&amp;type=5" title="As security threats grow more common, it's increasingly important to implement strong measures to protect your Salesforce data, your business, and ultimately, your customers. Usernames and passwords alone are no longer sufficient for guarding against unauthorized account access. Multi-factor authentication (MFA) is one of the simplest, most effective ways to enhance the security of your login process because it requires multiple pieces of evidence to prove a user is who they say they are. Salesforce requires MFA for all internal users, such as employees, who access your Salesforce org. Users with privileged access to Salesforce, such as admins, are required to use phishing-resistant verification methods to complete MFA.">Learn What MFA Is and Why It's So Important</a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_understand_requirements.htm&amp;release=264.0.0&amp;type=5" title="To protect users from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins to Salesforce products. Understand MFA requirements based on the type of org, the type of user, and the user's level of access.">Understand MFA Requirements</a></p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_security_tiers.htm&amp;release=264.0.0&amp;type=5" title="The multi-factor authentication (MFA) login process requires users to provide an identity verification method in addition to their username and password. Salesforce supports several types of verification methods, including passkeys (built-in authenticators and security keys) and authenticator apps. Some verification methods are stronger than others. Salesforce requires users with privileged permissions, such as admins, to use more secure methods.">MFA Verification Method Tiers</a>
            </p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&amp;release=264.0.0&amp;type=5" title="Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.">Help Users Register MFA Verification Methods for Direct Login</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_build_2.png" alt="Image of a wrench in a circle, indicating a new category in the MFA learning map"></span>
            </p>
            <p>
              <strong>MFA for Direct User Logins</strong>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_direct_logins_overview.htm&amp;release=264.0.0&amp;type=5" title="Salesforce requires MFA for all internal users who access production orgs and sandboxes. Salesforce provides MFA functionality with several supported verification methods: passkeys (built-in authenticators and security keys), Salesforce Authenticator, and third-party authenticator apps such as Google Authenticator. For most users, you can control which verification methods are available. For internal users with privileged access, passkeys are the only supported method that satisfies the phishing-resistant MFA requirement.">Enable MFA for Direct User
                Logins</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods.htm&amp;release=264.0.0&amp;type=5" title="The multi-factor authentication (MFA) login process requires users to provide an identity verification method in addition to their username and password. Salesforce MFA functionality supports several types of verification methods, including passkeys (built-in authenticators and security keys) and authenticator apps. You can control which methods are available to your users.">MFA Verification
                Methods for Direct Salesforce Login</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_config_available_verifiers.htm&amp;release=264.0.0&amp;type=5" title="Salesforce supports four identity verification methods for multi-factor authentication (MFA) and device activation: built-in authenticators, physical security keys, Salesforce Authenticator, and third-party authenticator apps. As a security best practice, require users to use phishing-resistant methods: built-in authenticators or security keys. In orgs created before Summer ’25, Salesforce Authenticator and third-party apps are automatically available to users, but a Salesforce admin must enable the options to use passkeys (built-in authenticators and physical security keys). In orgs created in Summer ’25 and later, all verification methods are allowed by default. For external users only, you can allow the use of one-time passcodes delivered via SMS text messages.">Configure the MFA
                Verification Options Available to Your Users</a>
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a name="security_overview_2fa__image_jlk_r45_dcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_overview_2fa__image_jlk_r45_dcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_extend_1.png" alt="Image of four arrows in a circle, indicating a new category in the MFA learning map"></span>
            </p>
            <p>
              <strong>MFA for Single Sign-On</strong>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_thirdparty_idp.htm&amp;release=264.0.0&amp;type=5" title="With single sign-on (SSO), users log in to Salesforce from another site, like Google (the SSO identity provider). To help prevent unauthorized access to Salesforce accounts, you're required to use multi-factor authentication (MFA) when logging in via SSO. You can set up an SSO flow where users log in to the identity provider and complete MFA before they're redirected to Salesforce. To use this option, Salesforce requires your identity provider to send specific authentication signals that indicate the MFA method.">MFA with an SSO Identity
                Provider</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_use_thirdparty_steps.htm&amp;release=264.0.0&amp;type=5" title="With single sign-on (SSO), users log in to Salesforce from another site, like Google (the SSO identity provider). Salesforce requires multi-factor authentication (MFA) when logging in via SSO. Here's how you can use your SSO identity provider's MFA service to satisfy the requirement. With this SSO flow, users log in to the identity provider and complete MFA before they're redirected to Salesforce.">Set Up MFA with an SSO
                Identity Provider</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_logins.htm&amp;release=264.0.0&amp;type=5" title="To help prevent unauthorized access to your account, Salesforce requires multi-factor authentication (MFA) when users log in via single sign-on (SSO). You can use the MFA service included in the Salesforce platform to satisfy this requirement. With this approach, when users log in to Salesforce, they're prompted to provide an MFA verification method to confirm their identity.">Use Salesforce MFA for SSO</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a name="security_overview_2fa__image_s3t_t45_dcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_overview_2fa__image_s3t_t45_dcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_build_2.png" alt="Image of a wrench in a circle, indicating a new category in the MFA learning map"></span>
            </p>
            <p>
              <strong>Phishing-Resistant MFA</strong>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_phishing_resistant.htm&amp;release=264.0.0&amp;type=5" title="Salesforce requires multi-factor authentication (MFA) for all employee logins to Salesforce products. For internal user accounts that have a higher level of access, such as admin accounts, Salesforce requires extra security: users must complete MFA using a phishing-resistant method, such as a passkey or security key. This requirement applies to direct and single sign-on (SSO) logins for active production and sandbox orgs.">Phishing-Resistant MFA Requirement for Privileged Users</a>
            </p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=005321563&amp;type=1&amp;language=en_US" target="_blank">Prepare for Phishing-Resistant MFA Enforcement for
                Privileged Users including Admins</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a name="security_overview_2fa__image_oq2_v45_dcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_overview_2fa__image_oq2_v45_dcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_develop_1.png" alt="Image of two sprockets in a circle, indicating a new category in the MFA learning map"></span>
            </p>
            <p>
              <strong>Support Your MFA Implementation</strong>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_delegate_2fa_mgt_ui.htm&amp;release=264.0.0&amp;type=5" title="Set up Salesforce admins, and trusted users who aren’t admins, to provide support for your org’s multi-factor authentication (MFA) implementation. For example, suppose you want your company’s Help Desk staff to assist admins by generating temporary verification codes for users who have lost or forgot their MFA verification methods. Assign the Manage Multi-Factor Authentication in User Interface user permission to all admins and anyone else who is supporting MFA, so they can generate codes and help end users with other MFA tasks.">Delegate MFA Management
                Tasks</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_access_recovery.htm&amp;release=264.0.0&amp;type=5" title="As a Salesforce admin, part of your role is managing and maintaining user access. With multi-factor authentication (MFA) in effect for your org, it’s important to know how to resolve MFA-related access issues that users can encounter. There are three likely scenarios. A user doesn’t have access to their MFA verification method and can’t log in. A user loses or replaces a verification method and must register a new one. And the connection between a user’s registered verification method and their Salesforce account stops working. Use temporary verification codes to allow users to regain access immediately. When dealing with a broken connection or a missing verification method, revoke the connection and help the user set up a new method.">Resolve MFA Access Issues for
                Your Users</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_monitor_usage_core.htm&amp;release=264.0.0&amp;type=5" title="Monitor multi-factor authentication (MFA) usage patterns and metrics to get a good understanding of your users’ experiences. There are several tools for monitoring and reporting on MFA usage patterns in your org. Options include the Lightning Usage App, MFA list views and the Identity Verification Methods report, and an MFA dashboard from Salesforce Labs.">Monitor MFA Usage in Your
                Org</a>
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>
              <a name="security_overview_2fa__image_nvt_x45_dcc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_overview_2fa__image_nvt_x45_dcc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_learn_end_1.png" alt="Image of a book in a circle, indicating the end of the MFA learning map"></span>
            </p>
            <p>
              <strong>Special Use Cases and Custom Solutions</strong>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.mfa_automation_totp.htm&amp;release=264.0.0&amp;type=5" title="Salesforce requires multi-factor authentication (MFA) for all UI logins, including logins from automation users. For automation use cases such as Robotic Process Automation (RPA), you can programmatically complete MFA using third-party authenticator apps that generate time-based one-time passwords (TOTPs).">Complete MFA Challenges for
                Automation Users</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_require_2fa_api.htm&amp;release=264.0.0&amp;type=5" title="Salesforce doesn't require multi-factor authentication (MFA) for integration login types via the API. But you can add extra protection for API access with the Multi-Factor Authentication for API Logins permission. With this permission, you require users to complete a second authentication challenge to access Salesforce APIs. API access includes the use of client apps such as the Data Loader and connected apps.">Set MFA Login Requirements
                for API Access</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_2fa_apex_config.htm&amp;release=264.0.0&amp;type=5" title="To implement your own multi-factor authentication (MFA) process, use Apex methods under the System.UserManagement class. The methods come as a pair for the Salesforce Authenticator and phone (SMS) identity verification methods — one to initiate a verification service, and one to complete the verification service. For password or time-based one-time password (TOTP) verification methods, you can use the second method alone to provide a complete verification service. Use of SMS for MFA is supported only for external users accessing your company’s Experience Cloud sites, employee communities, and other types of community portals.">Implement a Custom MFA
                Process with Apex</a>
            </p>
          </td>

        </tr>
      </tbody>
    </table>