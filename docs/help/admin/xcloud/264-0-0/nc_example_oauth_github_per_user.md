---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 237a3ec93a18c0067ecb9f5ff3898a9b70bb4835c4c8735a71efb91f4c97a80b
title: "Named Credential Example: OAuth 2.0 Browser Flow with a Per User Principal"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/nc_example_oauth_github_per_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.nc_example_oauth_github_per_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1551e3eb681d851fe18c1f03cc85f8c52bdc9f116f04b7398cbbdb7f4fc7f65
description: In this example, configure a named credential with the OAuth 2.0 Browser Flow to make authenticated callouts to GitHub. This example uses the Per User identity type, meaning that each user authenticates to GitHub.
products:
  - Security
release: "264"
---
# Named Credential Example: OAuth 2.0 Browser Flow with a Per User Principal

In this example, configure a named credential with the OAuth 2.0 Browser Flow to make authenticated callouts to GitHub. This example uses the Per User identity type, meaning that each user authenticates to GitHub.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission sets available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72511e93">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e93 ">To view named credentials:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e93 ">View Setup and Configuration</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e93 ">To create, edit, or delete named credentials:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e93 ">Manage Named Credentials or Customize Applications</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e93 ">To edit permission sets and user profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e93 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

This is the process for integrating Salesforce and GitHub.

1. In Salesforce, configure an external auth identity provider and copy its callback URL for the OAuth flow.
2. In GitHub, create an OAuth application for the connection to Salesforce.
3. In Salesforce, update the external auth identity provider that you created with the client ID and client secret from the GitHub application.
4. In Salesforce, add Accept headers: one for the token request and one for the refresh request.
5. In Salesforce, create an external credential that uses the external auth identity provider that you configured.
6. In Salesforce, create a named credential that uses the external credential that you configured.
7. In Salesforce, grant access to the external credential principal and the user external credential.

To use Apex to create an OAuth named credential to connect to GitHub, see [Create an OAuth Named Credential](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-create-oauth-cred.html) in the Named Credentials Developer Guide.

## Configure an External Auth Identity Provider in Salesforce

Create an external auth identity provider in Salesforce.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Named Credentials**.
2. Click the **External Auth Identity Providers** tab, and then click **New**.
3. Give the external auth identity provider a name such as GitHubIdp, and enter placeholder values in other required fields.
    
    You update these fields after you create the OAuth application in GitHub.
4. Keep the Authentication Protocol default value of **OAuth 2.0** and the Authentication Flow Type default value of **Authorization Code (Browser Flow)**.
5. Next, on the external auth identity provider detail page, copy the callback URL that Salesforce generated.
    
    When you create the application in GitHub, you enter this callback URL so that you or other Salesforce admins are redirected back to Salesforce after authenticating in GitHub.

## Create an OAuth App in GitHub

Create an OAuth application in GitHub to enable access to GitHub’s API.

1. In GitHub, give the application a name such as Salesforce, and use the callback URL that you copied from the external auth identity provider in Salesforce as the value for the Authorization callback URL.
    
    See [Creating an OAuth app](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app) in the GitHub documentation.
2. After you create the GitHub application, retrieve and save the client ID and client secret from the application’s settings.
    
    When you update the external auth identity provider that you created in Salesforce, you add these values.

## Update the External Auth Identity Provider in Salesforce

In Salesforce, update the external auth identity provider that you created with the values from the GitHub application and standard GitHub URLs.

1. On the external auth identity provider detail page, enter these values from GitHub.
    
     
    | Salesforce external auth identity provider Field | GitHub Value |
    | --- | --- |
    | Client ID | Client ID |
    | Client Secret | Client secret |
    | Authorize Endpoint URL | https://github.com/login/oauth/authorize |
    | Token Endpoint URL | https://github.com/login/oauth/access\_token |
2. Save your changes.

## Add Custom Request Parameters to the External Auth Identity Provider

In Salesforce, add an Accept HTTP header to specify the content type that the client can accept. You create one request parameter for the token request and one for the refresh request.

1. In the Custom Request Parameters section of the external auth identity provider, click **New**, and complete these fields.
    
     
    | Field | DESCRIPTION |
    | --- | --- |
    | Name | Enter Accept. |
    | Value | Enter application/json. |
    | Request Type | Select **Token Request**. |
    | Parameter Location | Select **HTTP Header**. |
2. Save your changes.
3. In the Custom Request Parameters section, click **New**, and complete these fields.
    
     
    | Field | DESCRIPTION |
    | --- | --- |
    | Name | Enter Accept. |
    | Value | Enter application/json. |
    | Request Type | Select **Refresh Request**. |
    | Parameter Location | Select **HTTP Header**. |
4. Save your changes.

## Create an External Credential

Create an external credential in Salesforce. The external credential holds the details of how Salesforce authenticates to a remote system. Use the OAuth 2.0 Browser Flow with the external auth identity provider that you created for the GitHub account.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Named Credentials**.
2. Click **External Credentials**, and then click **New**.
3. Complete the fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:75%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72511e680">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72511e683">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e680 "><samp class="parmname">Label</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e683 ">
                      <p>Enter <kbd>GitHub OAuth</kbd>.</p>
                      <p style="margin-bottom:0;">This label is a user-friendly
                        name for the external credential that’s displayed in the Salesforce user
                        interface, such as in list views.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e680 "><samp class="parmname">Name</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e683 ">
                      <p>Enter <kbd>GitHubOAuth</kbd>.</p>
                      <p style="margin-bottom:0;">The name is a unique identifier
                        that’s used to refer to this external credential from callout definitions to
                        GitHub.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e680 "><samp class="parmname">Authentication Protocol</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e683 ">Select <strong class="uicontrol">OAuth 2.0</strong>.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e680 "><samp class="parmname">Authentication Flow Type</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e683 ">Select <strong class="uicontrol">Browser Flow</strong>.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e680 "><samp class="parmname">Scope</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e683 ">Enter <kbd>gist</kbd>. This scope is a credential-level scope
                      that applies to all callouts that use this credential and request access to
                      gists in GitHub.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e680 "><samp class="parmname">Identity Provider</samp></td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e683 ">Select <strong class="uicontrol">External Auth Identity Provider</strong>, and then
                      select the external auth identity provider that you created to access
                      GitHub.</td>

                  </tr>
                </tbody>
              </table>
4. Save the external credential.

## Create an External Credential Principal

Create the external credential principal. The principal maps the external credential to user permissions to authorize users to make callouts to the remote system.

1. In the external credential’s details, scroll to the Principals section.
2. To create a principal, click **New**.
3. Enter the information for the principal.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:75%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72511e820">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72511e822">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e820 "><samp class="parmname">Parameter Name</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e822 ">Enter a name that references the external system, such as
                      <kbd>IndividualAccountAccess</kbd>.
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e820 "><samp class="parmname">Sequence Number</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e822 ">Assign a sequence number. A sequence number specifies the order of principals to
                      apply when a user participates in more than one principal. For example, a user can be part
                      of multiple permission sets that are applicable for a credential provider. Priority is
                      from lower to higher numbers.</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e820 "><samp class="parmname">Identity Type</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e822 ">
                      <p>Select <strong class="uicontrol">Per User Principal</strong>. </p>
                      <p style="margin-bottom:0;">Per-user authentication
                        provides access control at the individual user level.</p>
                    </td>
                  </tr>
                </tbody>
              </table>
4. Save the principal.

## Create a Named Credential

The named credential specifies the callout endpoint and uses the authentication configuration that you defined in the GitHub external credential.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Named Credentials**.
2. To create a named credential, click **New**.
3. Complete the fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:75%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72511e897">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72511e899">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e897 "><samp class="parmname">Label</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e899 ">
                      <p>Enter <kbd>GitHub API</kbd>.</p>
                      <p style="margin-bottom:0;">This label is a user-friendly name for
                        the named credential that’s displayed in the Salesforce user interface, such as in list
                        views.</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e897 "><samp class="parmname">Name</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e899 ">
                      <p>Enter <kbd>GithubAPI</kbd>.</p>
                      <p style="margin-bottom:0;">This name is a unique identifier that’s
                        used to refer to this named credential from a callout definition.</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e897 "><samp class="parmname">URL</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e899 ">Enter <kbd>https://api.github.com</kbd>.</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e897 "><samp class="parmname">External Credential</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e899 ">Select the <strong class="uicontrol">GitHub OAuth</strong> external credential that you
                      created.</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e897 "><samp class="parmname">Generate Authorization Header</samp></td>
                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72511e899 ">Leave this checkbox selected so that Salesforce generates an authorization header
                      and applies it to each callout to GitHub that references this named credential.</td>
                  </tr>
                </tbody>
              </table>
4. Save your changes.

## Create a Permission Set and Grant Principal Access

Use permission sets to grant access to the GitHub external credential’s principal so that users can make authenticated callouts to the GitHub API.

If you don’t already have a permission set that allows users to access external systems, create one first. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip To apply credential permissions to the largest number of users, link a principal to a permission set and then add the permission set to a permission set group.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Permission Sets**.
2. Click the permission set you created for accessing external systems.
3. In the Apps section, click **External Credential Principal Access**.
4. Click **Edit**.
5. Under the available external credential principals, select the principal for the GitHub external credential and move it to the enabled principals column.
    
    The principal’s name is concatenated from the external credential’s name and the parameter name of the external credential’s principal. In this example, for the external credential named `GitHubOAuth` with a parameter called `IndividualAccountAccess`, the name is `GitHubOAuth - IndividualAccountAccess`.
6. Save your changes.

Most standard permission sets and profiles have access to the User External Credentials object by default. If you use these permission sets and profiles, enabling external credential principals is the last step to create a named credential. For the guest user profile, and for some custom permission sets and profiles, you must assign User External Credentials object permissions manually so these users can make authenticated callouts to GitHub. See [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&release=264.0.0&type=5 "Tokens for named credential callouts are encrypted and stored in the User External Credential object. Any user performing an authenticated callout needs profile- or permission set-based access to user external credentials. Most standard permission sets and profiles have access to the User External Credentials object by default. For the guest user profile, and for some custom permission sets and profiles, you must assign User External Credentials object permissions manually.").

## Authenticate to GitHub

After you grant access to the principal and user external credentials, authenticate the principal on the external credential.

When the principal’s Identity Type is set to Per User Principal, each user must authenticate to GitHub following these steps.

1. From your personal settings, in the Quick Find box, enter External Credentials, and then select **External Credentials**.
2. In the tile of the GitHub external credential, click **Allow Access**.
3. Authenticate to GitHub. For example, enter a username and password.
    
    After authenticating to GitHub, the user is redirected back to Salesforce. The external credential is authenticated, and its tile shows Configured. To revoke authentication on an external credential, users click **Revoke Access**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip To make it easier for your users to authenticate to GitHub, you can also use Lightning Web Components (LWC) to build a custom button so they can more easily access the URL. See the [Authenticate on a Per User Basis](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-create-oauth-cred.html#example-authenticate-using-a-named-principal) example in the Named Credentials Developer Guide.

Congratulations, you have a working named credential that you and your users can use to make authenticated callouts to GitHub. See [Use the Named Credential in a Callout](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-use-oauth-cred-in-callout.html) in the Named Credentials Developer Guide.

#### See Also

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&release=264.0.0&type=5 "Intended to secure and simplify authenticated API callouts to external systems, a named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To streamline your Apex code and simplify the setup of authenticated callouts, specify a named credential as the callout endpoint.")