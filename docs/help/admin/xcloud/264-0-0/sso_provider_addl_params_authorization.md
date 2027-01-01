---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b6ae678162a311d0f0a3c008b9f98e1ec3f2da6947ae0d06e93eac39dcbf280
title: Control Where You Send Users for Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_addl_params_authorization.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_authorization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 363f0b3f17039a9c092ab4236274c50c64623740e090dba7a815390b784971f1
description: When you set up a Salesforce authentication provider, use an authorization endpoint host request parameter to send users to a specific page to approve authorization requests. You can use this parameter only for Salesforce authentication providers. You can’t use it to send users to an authorization page outside of a Salesforce domain.
products:
  - Security
release: "264"
---
# Control Where You Send Users for Authorization

When you set up a Salesforce authentication provider, use an authorization endpoint host request parameter to send users to a specific page to approve authorization requests. You can use this parameter only for Salesforce authentication providers. You can’t use it to send users to an authorization page outside of a Salesforce domain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74449e70">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74449e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74449e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74449e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74449e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

In an authentication provider single sign-on (SSO) flow, the relying party initiates authorization by redirecting the user to the authorization endpoint. To direct users to an authorization endpoint for a custom domain, such as a My Domain login URL, add an authorization endpoint host parameter to a Salesforce client configuration URL.

For example, you set up a Salesforce authentication provider and configure SSO with your custom Your Benefits connected app. You add an authorization endpoint host request parameter to your SSO client configuration URL to send users to a specific Salesforce domain for authorization. A user goes to the Your Benefits app to log in. The user is redirected to the authorization endpoint to provide their Salesforce credentials. At this endpoint, Salesforce asks the user to approve access to data in the Your Benefits app.

To direct your users to a specific Salesforce authorization endpoint, add the provAuthorizeEndpointHost request parameter to a client configuration URL with a valid HTTPS host. Query strings appended to the host URL are ignored. However, you can specify a site path.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

Here’s an example of a provAuthorizeEndpointHost parameter added to the Single Sign-On Initialization URL to send users to a My Domain for authorization, where:

```
https://login.salesforce.com/services/auth/sso/orgID/
URLsuffix?provAuthorizeEndpointHost=https://MyDomainName.my.salesforce.com
```

- orgID is your Salesforce Authentication Provider ID.
- URLsuffix is the value you specified when you [set up your Salesforce authentication provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_sfdc.htm&release=264.0.0&type=5 "To set up single sign-on (SSO) between two Salesforce orgs, configure a Salesforce authentication provider. Your users can log in to one org, the relying party, by using credentials from an identity provider org.").

Here’s an example of the provAuthorizeEndpointHost parameter being used to direct users to a site URL for authorization.

```
https://login.salesforce.com/services/auth/sso/orgID/
URLsuffix?provAuthorizeEndpointHost=https://MyDomainName.my.site.com%2Fbilling
```

If you don’t specify an authorization endpoint, Salesforce uses the default authorization endpoint for the Salesforce authentication provider. If no default is set for the authentication provider, Salesforce uses the endpoint for login.salesforce.com.

Changing the authorization endpoint doesn’t influence the token endpoint, which remains the configured or default host. For sandbox and production instances, it’s important for the authorization endpoint and token endpoint to match.

For example, your provider is set to use a production token endpoint. If you set the authorization endpoint to a sandbox instance, the flow fails because only the sandbox instance granted authorization. To fix this error, change the authorization endpoint to a production instance to match the token endpoint.

#### See Also

- [Add Functionality to an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params.htm&release=264.0.0&type=5 "After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.")