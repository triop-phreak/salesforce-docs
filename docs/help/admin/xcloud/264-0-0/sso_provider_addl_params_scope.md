---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 964fccd426f1b53e175890dceaf06206ea5ba324066c17c8bddd62bdb8bbf6f2
title: Customize Relying Party Data Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_addl_params_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 505e9362add79ce1d04ed09424385f8fc366c7c15a8eb9f10e57f6df1ec12e2b
description: When you set up single sign-on (SSO) with an authentication provider, use the scope parameter to customize data requests to a third party, like Facebook. For example, request access to the email address listed on a user’s Facebook profile. You can use this parameter with every authentication provider except Janrain.
products:
  - Security
release: "264"
---
# Customize Relying Party Data Requests

When you set up single sign-on (SSO) with an authentication provider, use the scope parameter to customize data requests to a third party, like Facebook. For example, request access to the email address listed on a user’s Facebook profile. You can use this parameter with every authentication provider except Janrain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70634e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage
                Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

In an authentication provider SSO flow, scopes define the type of data the relying party can request. After the user logs in, the relying party sends an authorization request. The third party validates the user and sends back the access token with scopes. If the user authorizes access to the data defined by the scopes, the relying party can access the requested third-party data.

For example, you set up a Google authentication provider to configure SSO with your Salesforce org as the relying party. You want to give users the ability to view their Google Drive in your Salesforce org. So you add the scope parameter to your SSO client configuration URL and implement an `Auth.AuthToken` method to retrieve the access token with the scopes you requested. A user logs in to your org, is redirected to authenticate with Google, and then approves Salesforce to access their Google Drive. Salesforce then displays the user’s Google Drive in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Some third parties require you to pre-register scopes before you can request them.

In addition to any scopes you specify, authentication providers provide default scopes. The default scopes vary depending on the third party, but they usually limit access to basic user information. For example, the Salesforce default scope is `id`, which gives you the user’s identity. To override default scopes, send scopes in a space-delimited string to the third party.

1. Add the scope parameter to a client configuration URL.
2. Use Apex `Auth.AuthToken` methods to retrieve the access token. See [AuthToken Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Auth_AuthToken.htm) in the Apex Reference Guide for more information.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

Here’s an example of a scope parameter requesting the Salesforce scopes api and webadded to the Single Sign-On Initialization URL, where:The Salesforceapi scope allows the relying party to access Connect REST API resources, while the web scope allows the relying party to use the access token on the web.`https://login.salesforce.com/services/auth/sso/orgID/URLsuffix?scope=id+api+web`

- orgID is your Auth. Provider ID.
- URLsuffix is the value you specified when you defined the authentication provider.

Valid scopes vary depending on the third party, so refer to your third-party documentation. Salesforce supports these scopes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70634e208">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70634e211">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Perform ANSI SQL queries on
                Customer Data Platform data</strong> (<code>cdp_query_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows ANSI SQL queries of Data Cloud data
              on behalf of the user.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Manage Pardot
                services</strong> (<code>pardot_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to Marketing Cloud Account
              Engagement API services on behalf of the user.
              Manage the full extent of accessible services in
              Account Engagement. (Pardot is now Marketing Cloud
              Account Engagement.) </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Manage Customer Data Platform
                profile data</strong> (<code>cdp_profile_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to Data Cloud REST API data.
              Use this scope to manage profile records.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Connect REST API
                resources</strong> (<code>chatter_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to Connect REST API resources
              on behalf of the user.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Manage Customer Data Platform
                Ingestion API data</strong> (<code>cdp_ingest_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to Data Cloud Ingestion API
              data. Use this scope to upload and maintain
              external datasets in Data Cloud. This scope is
              packaged in a JSON web token (JWT).</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Analytics REST API Charts
                Geodata resources</strong> (<code>eclair_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the Analytics REST API
              Charts Geodata resource.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Analytics REST API
                resources</strong> (<code>wave_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the Analytics REST API
              resources.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Manage user data via
                APIs</strong> (<code>api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the current, logged-in
              user’s account using APIs, such as REST API and
              Bulk API 2.0. This scope also includes <code>chatter_api</code>, which
              allows access to Connect REST API
              resources.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access custom
                permissions</strong> (<code>custom_permissions</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the custom permissions in
              an org associated with the connected app. This
              scope also shows whether the current user has each
              permission enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access the identity URL
                service</strong> (<code>id, profile, email, address,
                                                  phone</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the identity URL service.
              You can request <code>profile</code>, <code>email</code>, <code>address</code>, or <code>phone</code> individually to get the same
              result as using <code>id</code> because they’re synonymous.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Lightning
                applications</strong> (<code>lightning</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows hybrid apps to directly obtain
              Lightning child sessions through the OAuth 2.0
              hybrid app token flow and hybrid app refresh token
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access content
                resources</strong> (<code>content</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows hybrid apps to directly obtain
              content child sessions through the OAuth 2.0
              hybrid app token flow and hybrid app refresh token
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access unique user
                identifiers</strong> (<code>openid</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">
              <p>Allows access to the current, logged in
                user’s unique identifier for OpenID Connect
                apps.</p>
              <p style="margin-bottom:0;">In the OAuth 2.0 user-agent flow and the
                OAuth 2.0 web server flow, use the <code>openid</code> scope. In
                addition to the access token, this scope enables
                you to receive a signed ID token that conforms to
                the <a href="http://openid.net/connect/" target="_blank">OpenID
                  Connect specifications</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Full access</strong> (<code>full</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">
              <p>Allows access to all data accessible by the
                logged-in user, and encompasses all other
                scopes.</p>
              <p style="margin-bottom:0;"><code>full</code> doesn’t return a refresh token. You
                must explicitly request the <code>refresh_token</code> scope
                to get a refresh token.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Perform requests at any
                time</strong> (<code>refresh_token, offline_access</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows a refresh token to be returned when
              the requesting client is eligible to receive one.
              With a refresh token, the app can interact with
              the user’s data while the user is offline. This
              token is synonymous with requesting <code>offline_access</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Visualforce
                applications</strong> (<code>visualforce</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">
              <p>Allows access to customer-created
                Visualforce pages only. This scope doesn’t allow
                access to standard Salesforce UIs.</p>
              <p style="margin-bottom:0;">To allow
                hybrid apps to directly obtain Visualforce child
                sessions, include this scope with the OAuth 2.0
                hybrid app token flow or hybrid app refresh token
                flow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Manage user data via Web
                browsers </strong> (<code>web</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows use of the <code>access_token</code> on the
              web. This scope also includes <code>visualforce</code>, allowing
              access to customer-created Visualforce
              pages.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access chatbot
                services</strong> (<code>chatbot_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to Einstein Bot API
              services.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Headless Registration
                API</strong> (user_registration_api)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the API for the Headless
              Registration Flow. If you set up your flow to
              require authentication, you must pass in an access
              token that includes this scope.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Headless Forgot Password
                API</strong> (<code>forgot_password</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the API for the Headless
              Forgot Password Flow. If you set up your flow to
              require authentication, you must pass in an access
              token that includes this scope.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access all Data Cloud API
                resources</strong> (<code>cdp_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to all Data Cloud API
              resources.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access the Salesforce API
                Platform</strong> (<code>sfap_api</code>)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Allows access to the Salesforce API
              Platform, including API services accessed from
              <samp class="filepath">api.salesforce.com</samp> or the
              equivalent operating zone endpoint.
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e208 "><strong class="uicontrol">Access Interaction API
                resources</strong> (interaction_api) </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d70634e211 ">Reserved for future use.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Add Functionality to an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params.htm&release=264.0.0&type=5 "After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.")