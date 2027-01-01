---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47130d12b29b2b1792239b11d9c970af8e5be6861acd24fde0cf1287471f216c
title: Prompt Users to Reauthenticate and Reauthorize
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_addl_params_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_prompt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 298dbbed92be8bb87a71ac81165b2404a356741455d7d6800483ff54b3012e41
description: When you set up single sign-on (SSO) with an authentication provider, you can optionally add the prompt URL request parameter to client configuration URLs. This parameter specifies how the authorization server prompts the user to log in again and reapprove data access. For example, you can make a user log in again after signing up for an account.
products:
  - Security
release: "264"
---
# Prompt Users to Reauthenticate and Reauthorize

When you set up single sign-on (SSO) with an authentication provider, you can optionally add the prompt URL request parameter to client configuration URLs. This parameter specifies how the authorization server prompts the user to log in again and reapprove data access. For example, you can make a user log in again after signing up for an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9262e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9262e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9262e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9262e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9262e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

To control how the authorization server prompts the user to reauthenticate and reauthorize, add the prompt parameter to client configuration URLs. The third party determines which values are supported for this parameter. Consult your third party to determine which values you can use.

For example, you set up a Google authentication provider to configure SSO with your Salesforce org as the relying party. After users create a Google account, you want to prompt them to log in with their new Google credentials. To configure this prompt, add the prompt parameter to your SSO client configuration URL, and use values supported by Google.

A Salesforce authentication provider supports the following values for the prompt parameter:

- login—The authorization server prompts the user for reauthentication, forcing the user to log in again.
- consent—The authorization server prompts the user to reauthorize third-party data access before returning information to the relying party.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example This example uses Salesforce-supported values. Here’s the Single Sign-On Initialization URL with the prompt parameter added and set to login:

```
https://login.salesforce.com/services/auth/sso/00Di0000000hqQ8EAI/FB?prompt=login
```

You can also pass both values, separated by a space, to make the user log in and reauthorize. For example: ?prompt=login consent.

If you don’t add the prompt parameter, the user can continue with their existing session without logging in again.