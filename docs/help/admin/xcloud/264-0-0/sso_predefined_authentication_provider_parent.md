---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8be60a48efa75f90529e1a32dbbdf77a9f6b58c8c5dfc4d97b2b7a12c3fde49
title: Define an Authentication Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_predefined_authentication_provider_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_predefined_authentication_provider_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c1249fa0d44d9e0070f8630d98db23f209610d18d2c915136fe016b6db16e88
description: To use an authentication provider for single sign-on (SSO), define an authentication provider in Setup by using configuration information from a third-party identity provider. Control security settings, customize the SSO experience with error and logout URLs, and configure registration handler settings. Most authentication providers support single sign-on (SSO) and third-party data access, with the exceptions of GitHub, Microsoft Access Control Service, and X (formerly Twitter).
products:
  - Security
release: "264"
---
# Define an Authentication Provider

To use an authentication provider for single sign-on (SSO), define an authentication provider in Setup by using configuration information from a third-party identity provider. Control security settings, customize the SSO experience with error and logout URLs, and configure registration handler settings. Most authentication providers support single sign-on (SSO) and third-party data access, with the exceptions of GitHub, Microsoft Access Control Service, and X (formerly Twitter).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98560e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98560e68 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98560e68 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98560e68 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98560e68 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Manage Auth. Providers</p>
          </td>

        </tr>
      </tbody>
    </table>

Salesforce supports several different ways to set up authentication providers. For common third parties, such as Google and Microsoft, Salesforce providers predefined authentication provider types that can simplify setup. For third parties that don't support OpenID Connect, you can use Apex to create a custom authentication provider. Custom authentication providers give you the most flexibility over your SSO implementation.

## Predefined Authentication Provider Types

For these common providers, such as Google and Microsoft, Salesforce provides predefined authentication provider types that can simplify setup.

- Apple
- Bitbucket
- Concur
- Facebook
- GitHub
- Google
- Janrain
- LinkedIn
- Microsoft
- Microsoft Access Control Service
- MuleSoft
- OpenID Connect—this type supports any third party that uses the OpenID Connect protocol.
- Salesforce
- Slack
- X (formerly Twitter)

## Custom Authentication Providers

For more flexibility with your SSO implementation, you can create a custom authentication provider with Apex. For example, use a custom authentication provider to set up SSO for a third party that doesn't support OpenID Connect. Custom authentication providers use the OAuth 2.0 protocol.

## Authentication Provider Functionality

Here's a summary of provider types and what they support.

  
| Authentication Provider Type | Supports SSO | Supports Third-Party Data Access |
| --- | --- | --- |
| Apple | Yes | Yes |
| Custom | Yes | Yes |
| Facebook | Yes | Yes |
| GitHub | No | Yes |
| Google | Yes | Yes |
| Janrain | Yes | Yes |
| LinkedIn | Yes | Yes |
| Microsoft | Yes | Yes |
| Microsoft Access Control Service | No | Yes |
| OpenID Connect | Yes | Yes |
| Salesforce | Yes | Yes |
| Slack | Yes | Yes |
| X (formerly known as Twitter) | Yes | No |

## Configuration Resources

- **[Configure an Apple Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_apple.htm&release=264.0.0&type=5)**  
    Configure Apple as an authentication provider to allow users to log in to Salesforce or Experience Cloud using their Apple ID.
- **[Configure a Facebook Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_facebook.htm&release=264.0.0&type=5)**  
    Configure a Facebook authentication provider so your users can log in to Salesforce using their Facebook credentials.
- **[Configure a Google Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_google.htm&release=264.0.0&type=5)**  
    Configure Google as an authentication provider so your users can log in to Salesforce using their Google credentials.
- **[Configure a Janrain Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_janrain.htm&release=264.0.0&type=5)**  
    Configure Janrain as an authentication provider so your users can log in to Salesforce using their Janrain credentials.
- **[Configure a LinkedIn Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_linkedin.htm&release=264.0.0&type=5)**  
    Configure LinkedIn as an authentication provider so your users can log in to Salesforce using their LinkedIn credentials.
- **[Configure a Microsoft Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_microsoft_only.htm&release=264.0.0&type=5)**  
    Set up a Microsoft authentication provider so your users can log in to Salesforce with their Microsoft credentials. This provider supports authentication with all services provided by Microsoft Azure Active Directory (AD).
- **[Configure a Microsoft® Access Control Service Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_microsoft.htm&release=264.0.0&type=5)**  
    You can use Microsoft Access Control Service as an authentication provider using the OAuth protocol. Typically, a Microsoft Office 365 service like SharePoint® Online handles authorization. SSO authentication from a Microsoft authentication provider isn’t supported.
- **[Configure a Salesforce Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_sfdc.htm&release=264.0.0&type=5)**  
    To set up single sign-on (SSO) between two Salesforce orgs, configure a Salesforce authentication provider. Your users can log in to one org, the relying party, by using credentials from an identity provider org.
- **[Configure a Slack Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_slack.htm&release=264.0.0&type=5)**  
    Configure a Slack authentication provider so your users can log in to Salesforce using their Slack credentials.
- **[Configure an X (Formerly Twitter) Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_twitter.htm&release=264.0.0&type=5)**  
    Configure an X (formerly known as Twitter) authentication provider so that your users can log in to Salesforce from their X account.
- **[Configure an Authentication Provider Using OpenID Connect](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_openid_connect.htm&release=264.0.0&type=5)**  
    To configure single sign-on (SSO) with Salesforce as the relying party for a third-party OpenID provider, set up an authentication provider that implements OpenID Connect. With this configuration, your users can log in to Salesforce from the OpenID provider and authorize Salesforce to access protected data.
- **[Create a Custom External Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_plugin_custom.htm&release=264.0.0&type=5)**  
    To configure single sign-on (SSO) from a third party that supports OAuth but not OpenID Connect, create a custom authentication provider. With a custom authentication provider, users can log in to your Salesforce org with third-party credentials.
- **[Configure a Salesforce-Managed Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_global_auth.htm&release=264.0.0&type=5)**  
    To simplify authentication provider setup for sandbox use cases, use Salesforce-managed third-party apps. This process saves you the time and effort of creating your own third-party app and managing its credentials. Salesforce provides third-party apps for several common providers, such as Google, Microsoft, and Slack.

#### See Also

- [Add Identity Providers to the My Domain Login Page](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_login_id_prov.htm&type=5&language=en_US)