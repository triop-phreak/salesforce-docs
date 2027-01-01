---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b5273a60916e27151e506cf82fbaed9797cc39450ae9036648fe0c645dc86f5
title: Define a Legacy Named Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/named_credentials_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48cb9675cc542b3196edde212db3d15434e62a84f759ded42a1bf1a8171f5732
description: Create a legacy named credential to specify the URL of a callout endpoint and its required authentication parameters in one definition. You can then specify the legacy named credential as a callout endpoint to let Salesforce handle all authentication. You can also skip remote site settings, which are otherwise required for callouts to external sites, for the site defined in the legacy named credential.
products:
  - Security
release: "264"
---
# Define a Legacy Named Credential

Create a legacy named credential to specify the URL of a callout endpoint and its required authentication parameters in one definition. You can then specify the legacy named credential as a callout endpoint to let Salesforce handle all authentication. You can also skip remote site settings, which are otherwise required for callouts to external sites, for the site defined in the legacy named credential.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85067e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e59 ">To view legacy named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e59 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e59 ">To create, edit, or delete legacy named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e59 ">Manage Named Credentials or Customize Applications</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important In Winter ’23, Salesforce introduced an improved named credential that’s extensible, customizable, and more secure. We strongly recommend that you use this preferred credential instead of legacy named credentials, which are no longer updated or enhanced. For information on extensible, customizable named credentials, see [Named Credentials Schema](https://help.salesforce.com/s/articleView?id=xcloud.nc_parts_of_nc.htm&release=264.0.0&type=5 "Named credentials and external credentials simplify and enable greater reuse of setup for secure and authenticated callouts.").

Legacy named credentials are supported in these types of callout definitions:

- Apex callouts
- External data sources of these types:
    - Salesforce Connect: OData 2.0
    - Salesforce Connect: OData 4.0
    - Salesforce Connect: Custom (developed with the Apex Connector Framework)
    - Salesforce Connect: Amazon DynamoDB
- External Services

To set up a legacy named credential:

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Named Credentials**.
2. To create a legacy named credential, click **New Legacy** from the dropdown menu. To edit an existing legacy credential, click its link and click **Edit**.
3. Enter information in the fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85067e172">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85067e175">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e172 "><samp class="parmname">Label</samp></td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e175 ">
                  <p>A user-friendly name for the legacy named credential that’s displayed in
                    the Salesforce user interface, such as in list views.</p>
                  <p style="margin-bottom:0;">If you set
                    <samp class="parmname">Identity Type</samp> to Per User, this label appears when your
                    users view or edit their authentication settings for external
                    systems.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e172 "><samp class="parmname">Name</samp></td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e175 ">
                  <p>A unique identifier that’s used to refer to this legacy named credential
                    from callout definitions and through the API.</p>
                  <p style="margin-bottom:0;">The name can contain only
                    underscores and alphanumeric characters. It must be unique, begin with a
                    letter, not include spaces, not end with an underscore, and not contain two
                    consecutive underscores.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e172 "><samp class="parmname">URL</samp></td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e175 ">
                  <p>The URL or root URL of the callout endpoint. Must begin with
                    <kbd>http://</kbd> or <kbd>https://</kbd>. Can include
                    a path but not a query string. Examples:
                  </p>
                  <ul>
                    <li><samp class="filepath">http://my_endpoint.example.com</samp></li>

                    <li><samp class="filepath">https://my_endpoint.example.com/secure/payroll</samp></li>

                  </ul>
                  <div>
                    <p>You can, however, append a query string and a specific path in the
                      callout definition’s reference to the legacy named credential. For example, an
                      Apex callout could reference the legacy named credential “My_Payroll_System”
                      as
                      follows.</p>
                    <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-java">HttpRequest req = new HttpRequest();
req.setEndpoint('<strong><code>callout:My_Payroll_System/paystubs?format=json</code></strong>');
</code></pre>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e172 "><samp class="parmname">Certificate</samp></td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e175 ">
                  <p>If you specify a certificate, your Salesforce org supplies it when
                    establishing each two-way SSL connection with the external system. <span id="named_credentials_define__field_certificate_description_details"><a name="named_credentials_define__field_certificate_description_details"><!-- --></a>The certificate is used for digital
                      signatures, which verify that requests are coming from your Salesforce
                      org.</span></p>
                  <p style="margin-bottom:0;">This certificate is for the callout endpoint URL. If you plan to
                    use the JWT or JWT Token Exchange authentication protocol, enter the token
                    endpoint URL certificate in the <strong class="uicontrol">JWT Signing Certificate</strong>
                    field. The <strong class="uicontrol">JWT Signing Certificate</strong> field is displayed
                    when you select <kbd>JWT</kbd> or <kbd>JWT Token
                      Exchange</kbd> for the <strong class="uicontrol">Authentication Protocol</strong>
                    field, as described in a later step.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e172 "><samp class="parmname">Identity Type</samp></td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e175 ">
                  <p>Determines whether you're using one set or multiple sets of credentials to
                    access the external system.</p>
                  <ul>
                    <li>Anonymous: No identity and therefore no authentication.</li>

                    <li>Per User: Use separate credentials for each user who accesses the external
                      system via callouts. Select this option if the external system restricts
                      access on a per-user basis.<p>After you grant user access through permission
                        sets or profiles in Salesforce, users can manage their own authentication
                        settings for external systems in their personal settings. If you’re using
                        JWT or JWT Token Exchange, the per-user credentials are handled for them.
                      </p>
                    </li>

                    <li>Named Principal: Use the same set of credentials for all users who access
                      the external system from your org. Select this option if you designate one
                      user account on the external system for all your Salesforce org users.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
4. Select the authentication protocol.
    
    - If you select **Password Authentication**, enter the username and password for accessing the external system.
    - If you select **OAuth 2.0**, complete the following fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:75%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85067e330">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85067e333">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e330 "><samp class="parmname">Authentication Provider</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e333 ">Choose the provider. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.sso_authentication_providers.htm&amp;release=264.0.0&amp;type=5" title="With authentication providers, your users can log in to your Salesforce org or Experience Cloud site with single sign-on (SSO) using credentials from a third party. Authentication providers also give your users access to protected third-party data. Salesforce offers several ways to configure authentication providers, such as with OpenID Connect or with a custom OAuth 2.0 configuration. Which protocol you can use depends on the third party.">Authentication Provider SSO</a>.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e330 "><samp class="parmname">Scope</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e333 ">
                      <p>Specifies the scope of permissions to request for the access token.
                        Your authentication provider determines the allowed values. See <a href="https://help.salesforce.com/s/articleView?id=sso_provider_addl_params_scope.htm&amp;language=en_US" target="_blank">Use the Scope Parameter</a>. </p>
                      <ul>
                        <li>The value that you enter replaces the <samp class="parmname">Default
                            Scopes</samp> value that’s defined in the specified authentication
                          provider.</li>

                        <li>Whether scopes are defined can affect whether each OAuth flow prompts
                          the user with a consent screen.</li>

                        <li>We recommend that you request a refresh token or offline access.
                          Otherwise, when the token expires, you lose access to the external
                          system.</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e330 "><samp class="parmname">Start Authentication Flow on Save</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e333 ">
                      <p>To authenticate to the external system and obtain an OAuth token,
                        select this checkbox. This authentication process is called an OAuth
                        flow.</p>
                      <p>When you click <strong class="uicontrol">Save</strong>, the external system
                        prompts you to log in. After successful login, the external system grants
                        you an OAuth token for accessing its data from this org.</p>
                      <p style="margin-bottom:0;">Redo the
                        OAuth flow when you need a new token—for example, if the token expires—or
                        if you edit the <samp class="parmname">Scope</samp> or <samp class="parmname">Authentication
                          Provider</samp> fields. When the token expires, the external system
                        returns a 401 HTTP error status.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    - If you select **JWT** or **JWT Token Exchange**, complete the following fields.
        
         
        | Field | Description |
        | --- | --- |
        | Issuer | Specify who issued the JWT using a case-sensitive string. |
        | Scope | JWT Token Exchange only. Determines the permissions associated with the tokens that you’re requesting. |
        | Token Endpoint URL | JWT Token Exchange only. The URL of the authorization provider. JSON Web Token requests are sent to the provider in exchange for access tokens. |
        | Per User Subject | Per User identity type only. Formula string calculating the JWT’s subject. Include API names and constant strings in quotes. Allows a dynamic subject unique per user requesting the token. For example, 'User='+$User.Id. |
        | Named Principal Subject | Named Principal identity type only. Enter static text, without quotes, that specifies the JWT subject. |
        | Audiences | External service or other allowed recipients for the JWT. Store each audience as a case-sensitive string on a new line. |
        | Token Valid for | The length of time that the token is valid to authenticate the user into the external system. |
        | JWT Signing Certificate | Certificate verifying the JWT’s authenticity to external systems. |
    - If you select **AWS Signature Version 4**, complete the following fields.
        
         
        | Field | Description |
        | --- | --- |
        | AWS Access Key ID | First part of the access key used to sign programmatic requests to AWS. |
        | AWS Secret Access Key | Second part of the access key used to sign programmatic requests to AWS. |
        | AWS Region | The AWS region name for the legacy named credential’s endpoint. For example, us-east-1. |
        | AWS Service | The AWS utility to access. |
5. If you want to use custom headers or bodies in the callouts, enable the relevant options.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:42.5%">
              <col style="width:57.49999999999999%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85067e622">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85067e625">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e622 "><samp class="parmname">Generate Authorization Header</samp></td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e625 ">
                  <p>By default, Salesforce generates an authorization header and applies it to
                    each callout that references the legacy named credential.</p>
                  <p>Deselect this option
                    only if one of the following statements applies.</p>
                  <ul>
                    <li>The remote endpoint doesn’t support authorization headers.</li>

                    <li>The authorization headers are provided by other means. For example, in
                      Apex callouts, the developer can have the code construct a custom
                      authorization header for each callout.</li>

                  </ul>
                  <p style="margin-bottom:0;">This option is required if you reference the legacy named credential
                    from an external data source.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e622 ">
                  <p><samp class="parmname">Allow Merge Fields in HTTP Header</samp></p>
                  <p style="margin-bottom:0;"><samp class="parmname">Allow
                      Merge Fields in HTTP Body</samp></p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85067e625 ">
                  <p>In each Apex callout, the code specifies how the HTTP header and request
                    body are constructed. For example, the Apex code can set the value of a cookie
                    in an authorization header.</p>
                  <p>These options enable the Apex code to use merge
                    fields to populate the HTTP header and request body with org data when the
                    callout is made.</p>
                  <p style="margin-bottom:0;">These options aren’t available if you reference the
                    legacy named credential from an external data source.</p>
                </td>

              </tr>
            </tbody>
          </table>

To reference a legacy named credential from a callout definition, use the legacy named credential URL. A legacy named credential URL contains the scheme `callout:`, the name of the legacy named credential, and an optional path. For example: `callout:`My\_Named\_Credential`/`some\_path.

You can append a query string to a legacy named credential URL. Use a question mark (?) as the separator between the legacy named credential URL and the query string. For example: `callout:`My\_Named\_Credential`/`some\_path`?format=json`.

#### See Also

- [Understand Legacy Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_legacy_about.htm&release=264.0.0&type=5 "A legacy named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. Legacy named credentials are deprecated and are unsupported in future releases.")
- [Authentication Protocols for Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_auth_protocols.htm&release=264.0.0&type=5 "Your connections between Salesforce and external systems use an authentication protocol to confirm secure communication between the two systems. Choose the authentication protocol that matches the configuration of the external system that you connect to. When you do, keep the strengths and considerations of each authentication protocol in mind.")
- [Grant Access to Authentication Settings for Legacy Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_permsets_profiles.htm&release=264.0.0&type=5 "For legacy named credentials that use per-user authentication, grant access to users through permission sets and profiles. Doing so lets users set up and manage their own authentication settings for accessing the external system.")
- [_Apex Developer Guide_: Invoking Callouts Using Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts.htm)
- [Create Named Credentials and External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&release=264.0.0&type=5 "To simplify the setup of authenticated callouts, create an external credential to specify an authentication protocol and then specify a named credential as the callout endpoint. Add custom headers to cover more use cases and security requirements. Use a permission set or profile to grant access so that users can make authenticated callouts. You can create and configure named credentials programmatically or through the Salesforce UI.")