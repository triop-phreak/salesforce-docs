---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d2404f5437670c51072a5e4dc4a9d40f569cb0a2a10ebcd68887ddcf5585c0
title: Review External Client Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df2da2ce26da98d36023b50c72bc488b153c7aecb476b20e4cf7ebcaedd6260
description: Learn about external client apps.
products:
  - Security
release: "264"
---
# Review External Client Apps

Learn about external client apps.

- **[External Client App Settings: Metadata Secrets Protection Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_app_settings_metadata_secrets_protection.htm&release=264.0.0&type=5)**  
    This security setting prevents the sensitive plaintext consumer secrets used for OAuth authentication from being retrieved or exported through the Salesforce Metadata API.
- **[External Client App Settings: REST API Secret Masking Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_app_settings_rest_api_secret_masking.htm&release=264.0.0&type=5)**  
    This security setting blocks the ability to query or retrieve sensitive plaintext OAuth consumer secrets through programmatic REST API calls.
- **[Configure the External Client App OAuth Settings: OAuth Scope Least Privilege Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_the_external_client_app_oauth_settings_oauth_scope_least_privilege.htm&release=264.0.0&type=5)**  
    ECAs allow for highly granular OAuth scopes, which control permissions for the ECA.
- **[Configure the External Client App OAuth Settings: Configure ID Token Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_the_external_client_app_oauth_settings_configure_id_token.htm&release=264.0.0&type=5)**  
    This control defines the security parameters for identity tokens, including their lifespan, authorized recipients, and the specific user attributes or permissions included in the data payload.
- **[OAuth Flow Enablement: Disable Client Credentials Flow Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_flow_enablement_disable_client_credentials_flow.htm&release=264.0.0&type=5)**  
    This security setting deactivates the OAuth 2.0 grant type that lets an application authenticate and access data using only its own credentials without any user intervention or presence.
- **[OAuth Flow Enablement: Enable Authorization Code and Credentials Flow Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_flow_enablement_enable_authorization_code_and_credentials_flow.htm&release=264.0.0&type=5)**  
    This security setting activates a modern OAuth 2.0 extension that lets an application securely exchange a temporary authorization code for access tokens while maintaining a strict link to the application's unique credentials.
- **[OAuth Flow Enablement: Enable JWT Bearer Flow Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_flow_enablement_enable_jwt_bearer_flow.htm&release=264.0.0&type=5)**  
    This security setting activates a certificate-based OAuth 2.0 flow that lets an application authenticate by signing a JSON Web Token (JWT) with a private key instead of using a static shared secret.
- **[Security: Require Secret for Web Server Flow Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_security_require_secret_for_web_server_flow.htm&release=264.0.0&type=5)**  
    This security setting mandates that the web server or application must provide a unique client secret to Salesforce to complete the exchange of an authorization code for an access token.
- **[Security: Require Secret for Refresh Token Flow Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_security_require_secret_for_refresh_token_flow.htm&release=264.0.0&type=5)**  
    This security setting mandates that an application must provide a valid client secret alongside a refresh token to obtain a new, active access token from the Salesforce authorization server.
- **[Security: Require Proof Key for Code Exchange (PKCE) Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_security_require_proof_key_for_code_exchange_pkce.htm&release=264.0.0&type=5)**  
    This security setting mandates a cryptographic handshake across all compatible OAuth 2.
- **[Security: Enable Refresh Token Rotation Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_security_enable_refresh_token_rotation.htm&release=264.0.0&type=5)**  
    This security setting invalidates and replaces each refresh token with a new, single-use token whenever a client uses it to obtain a new access token.
- **[Security: Issue JSON Web Token (JWT)-based Access Tokens for Named Users Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_security_issue_json_web_token_jwt_based_access_tokens_for_named_users.htm&release=264.0.0&type=5)**  
    This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens.
- **[Web App: SAML Policy Strengthening, Single Logout, Signature Verification, and Encrypting Response](https://help.salesforce.com/s/articleView?id=xcloud.shr_web_app_saml_policy_strengthening_single_logout_signature_verification_and_encrypting_response.htm&release=264.0.0&type=5)**  
    This suite of security policies terminates SAML-based sessions globally upon logout, that all incoming authentication requests are cryptographically verified for authenticity.
- **[External Client Apps: Mobile App Settings: Mobile Screen Lock Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_apps_mobile_app_settings_mobile_screen_lock.htm&release=264.0.0&type=5)**  
    The control enforces a mandatory authentication mechanism, such as a PIN, password, or biometric factor, that must be successfully validated before a user can access the mobile application or the device environment.
- **[Push Notification Settings and Policies for Mobile: Mobile Push Security Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_push_notification_settings_and_policies_for_mobile_mobile_push_security.htm&release=264.0.0&type=5)**  
    The control establishes a secure architecture for transmitting out-of-band alerts to mobile devices by governing the content, encryption, and delivery protocols used by notification services.
- **[Notification Settings: External Client App’s Notification Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_notification_settings_external_client_app_s_notification_settings.htm&release=264.0.0&type=5)**  
    The control facilitates the configuration of mobile push notifications to alert users of specific Salesforce events.
- **[Configure OAuth Policies: Custom Attribute Security Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_custom_attribute_security.htm&release=264.0.0&type=5)**  
    This security setting lets Salesforce admins define and restrict the specific user-level metadata and company claims that are injected into the cryptographically signed OAuth ID token.
- **[Configure OAuth Policies: Configure Client Credential Flow Policies Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_configure_client_credential_flow_policies.htm&release=264.0.0&type=5)**  
    This security posture discourages the use of the Client Credentials flow in favor of more secure, user-context-based authentication methods.
- **[Configure OAuth Policies: OAuth 2.0 Code and Credential Flow Policies for External Client Apps Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_oauth_2_0_code_and_credential_flow_policies_for_external_client_apps.htm&release=264.0.0&type=5)**  
    This security setting defines the specific operational parameters and authorization constraints for both interactive authorization code exchanges and automated machine-to-machine client credential flows.
- **[Configure OAuth Policies: Stage, Rotate, and Delete OAuth Credentials for an External Client App Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_stage_rotate_and_delete_oauth_credentials_for_an_external_client_app.htm&release=264.0.0&type=5)**  
    This security process uses the Salesforce REST API to programmatically generate, rotate, and retire consumer secrets and consumer keys for External Client Apps without exposing them in the administrative user interface.
- **[Configure OAuth Policies: Manage External Client App OAuth Credentials with AWS Secrets Manager Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_manage_external_client_app_oauth_credentials_with_aws_secrets_manager.htm&release=264.0.0&type=5)**  
    This security integration enables Salesforce to automatically synchronize and store External Client App OAuth consumer secrets directly within a centralized AWS Secrets Manager vault.
- **[Configure OAuth Policies: Manage External Client App OAuth Usage Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_manage_external_client_app_oauth_usage.htm&release=264.0.0&type=5)**  
    This security setting provides Salesforce admins with a centralized interface to monitor, install, and block individual External Client App instances to regulate which third-party integrations can actively access organizational data.
- **[Configure OAuth Policies: Manage the Start URL for External Client Apps Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_manage_the_start_url_for_external_client_apps.htm&release=264.0.0&type=5)**  
    This security setting lets Salesforce admins define and validate the specific landing page URL where users are directed after completing the OAuth authorization process for an External Client App.
- **[Configure OAuth Policies: Configure Custom Scopes for External Client Apps Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_configure_custom_scopes_for_external_client_apps.htm&release=264.0.0&type=5)**  
    This security setting enables Salesforce admins to define specific, limited access permissions that allow external applications to interact only with designated protected resources.
- **[Configure OAuth Policies: Specify Profiles/Perm Sets for Access to External Client Apps Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_specify_profiles_perm_sets_for_access_to_external_client_apps.htm&release=264.0.0&type=5)**  
    These security settings restrict application access and App Launcher visibility to a specific subset of users by requiring explicit administrative pre-authorization through assigned profiles and permission sets.
- **[External Client Apps Creation with Metadata API: Restrict External Client App Creation Using Metadata API Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_apps_creation_with_metadata_api_restrict_external_client_app_creation_using_metadata.htm&release=264.0.0&type=5)**  
    This security setting restricts the ability to define and deploy External Client App metadata through the Metadata API to only authorized developers and administrators.