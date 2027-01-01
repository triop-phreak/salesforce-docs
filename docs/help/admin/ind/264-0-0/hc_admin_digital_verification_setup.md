---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65dbf2f74d7c244ffdf7b8a96afb1c2acdf2c1cb8bf869ffdea4d968a5b43243
title: Set Up Electronic Signatures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_verification_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b229556523e336afb2f08418da3cfa3d310d780f60f1d847c6beea1cb97ba2
description: Set up the Digital Verifications feature to manage electronic signatures in Salesforce rather than in a 3rd-party application.
products:
  - Life Sciences
release: "264"
---
# Set Up Electronic Signatures

Set up the Digital Verifications feature to manage electronic signatures in Salesforce rather than in a 3rd-party application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160925e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To set up and manage electronic signatures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of
                Custody User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">Salesforce admin profile</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To create local External Client Apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">Create, edit, and delete External Client Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To configure External Client Apps OAuth settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">Create, edit, and delete External Client Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To read, create, update, or delete connected apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected Apps</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Auth. Providers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">To create, edit, or delete named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160925e66 ">
              <p>Manage Named Credentials</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Applications</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add users to a user group or assign them a participant role. If the user or the role is a designated verifier, they can sign a record that’s ready for signing.
    
    See [Set Up User Groups for Care Teams](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_orchestration_user_group.htm&release=264.0.0&type=5 "Help your care team perform therapy tasks faster by assigning assessment or digital verification tasks to a user group rather than a single user. With user groups you can configure more than one user in a role, such as a doctor or clinician, who can perform the same task. For example, you can select user groups as designated verifiers in electronic signature trails. Any user in the user group can sign the digital verification record.") or [Set Up Participant Roles for Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_set_up_participant_roles.htm&release=264.0.0&type=5 "Configure participant roles before you assign tasks or care program enrollee work order steps to users in your org. When you create teams dedicated to performing a work type in your org, assign roles to the team members so that they can perform the therapy tasks.").
2. Create a signature trail.
    
    See [Create a Signature Trail](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_create_signature_trail.htm&release=264.0.0&type=5 "Create a signature trail that sets the number of required signatures and determines if designated verifiers must sign the records in a specific order. After you create the trail, configure the signature details.").
3. Define signature details such as the designated verifiers.
    
    See [Define a Signature](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_define_signature.htm&release=264.0.0&type=5 "After you create a signature trail, define signature details such as the order of designated verifiers and whether designated verifiers belong to a user group or have a specific participant role. You also set the text for the pre- and post-signing reasons.").
4. Validate the signers’ CRM credentials using this setup if they use Experience Cloud. For internal users, you need not configure this setup.
    1. Create an external client app to act as an OAuth client that performs the validation.
        
        See [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&language=en_US) to create an external client app and [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&language=en_US) to configure the OAuth settings. Here are some specific OAuth settings to configure.
        
        - In Callback URLs, enter these URLs with line breaks.
            - For Auth Provider callback, enter https://<org-domain>/services/authcallback/<AuthProviderUrlSuffix.
            - For community Auth Provider callback, enter https://<community-site-domain>/<pathPrefix>/services/authcallback/<AuthProviderUrlSuffix> and https://<community-site-domain>/services/oauth2/echo.
        - Enable a device flow and configure its settings.
        - Disable **Require Proof Key for Code Exchange (PKCE) extension for Supported Authorization Flows**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
        
        Important If you must create a connected app, contact Salesforce Support to enable creating one and follow the instructions in [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.connected_app_create_api_integration.htm). Creating connected apps is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using external client apps instead. For more details, see [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US).
    2. Configure the client app’s policies to pre-authorize approved portal user profiles for headless authentication.
        
        See [Preauthorize User App Access Through External Client App Policies](https://help.salesforce.com/s/articleView?id=xcloud.preauth_user_app_access_through_eca.htm&language=en_US).
    3. Create an authentication provider that stores authentication details such as the consumer key and secret, and authorization endpoints.
        
        See [Configure a Salesforce Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_sfdc.htm&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Disable **Use Proof Key for Code Exchange (PKCE) Extension**, you need not automatically enable the PKCE Extension.
    4. Create a named credential that references the authentication provider and authenticate the created credential using the basic authentication protocol.
        
        See [Define a Legacy Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_define.htm&language=en_US) to create a named credential and [Authentication Protocols for Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_auth_protocols.htm&language=en_US) to authenticate it. Here are some specific settings to configure when you create a named credential.
        
        - In Identity Type, select **Salesforce**.
        - In Authentication Protocol, select **OAuth 2.0**.
        - In Authentication Provider, search for and select **Salesforce External Provider**.
        - In Scope, enter **refresh\_token full**.
    5. Configure digital site experience to support headless login.
        
        See the Headless Username-Password Login section in [OAuth 2.0 for First-Party Applications: Configure Experience Cloud Settings](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_auth_challenge_experience_settings.htm&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Disable **Require reCAPTCHA to access the OAuth 2.0 authorization challenge endpoint for username-password login authorization flows**, you don’t require reCAPTCHA on the OAuth 2.0 authorization challenge endpoint.
    6. Configure remote site settings to enable outbound calls during authentication. See [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&language=en_US).
    7. In Setup, go to the Advanced Therapy Management Settings page, and then set the named credential record ID for digital verification.
    8. In Setup, go to the OAuth and OpenID Connect Settings page, and then enable **Allow OAuth Username-Password Flows**.
5. Configure a decision table that stores digital verification setup information such as the required number of electronic signatures and the verification process type.
    
    See [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&language=en_US).
6. Create digital verification records automatically with a new flow or by overriding a managed flow that creates or updates the related reference records. You can also create a subflow to confirm that all signatures on a trail are complete.
    
    See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US).
7. Add the Digital Verification List component to the Home page or a record page such as the Care Program Enrollee record page.
    
    See [Add the Pending Signature Component to a Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_add_pending_signature_component.htm&release=264.0.0&type=5 "Help users track when records are ready for their signature by adding the Digital Verification List component to the Home page or a record page such as the Care Program Enrollee record page. Users can view a list of digital verifications that either require signatures or are rejected but still open.").