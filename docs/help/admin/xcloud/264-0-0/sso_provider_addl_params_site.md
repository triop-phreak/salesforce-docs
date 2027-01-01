---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba9172699404fb4c98362ac63db90e99f19fcf5eecec5b3ba67880f7cae9b5d
title: Support Salesforce Sites for an Authentication Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_provider_addl_params_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f34c8150988e96885e034910bb67bdd78e4d269dabf2e94caaa9d3cacc05311
description: When you set up single sign-on (SSO) with an authentication provider, use the site request parameter to log in users to a site. You can also link to a site user.
products:
  - Security
release: "264"
---
# Support Salesforce Sites for an Authentication Provider

When you set up single sign-on (SSO) with an authentication provider, use the site request parameter to log in users to a site. You can also link to a site user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99515e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99515e70 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99515e70 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99515e70 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99515e70 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Manage Auth. Providers</p>
            </td>

          </tr>
        </tbody>
      </table>

To use your authentication provider with a site:

- Enable the authentication provider to use with a site.
- Ensure that the site is configured to use the same portal.
- Add the site-specific login URL information to the appropriate client configuration URL, such as the Single Sign-On Initialization URL, using the site parameter

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

You create a site login Visualforce page or default login page. Here’s an example of the site’s login URL: `https://MyDomainName.my.site.com/SiteLogin`.

Here’s an example of a site-login URL added to the Single Sign-On Initialization URL using the site parameter, where:`https://login.salesforce.com/services/auth/sso/orgID/URLsuffix?site=https://MyDomainName.my.site.com/SiteLogin`

- orgID is your Auth. Provider ID
- URLsuffix is the value you specified when you defined the authentication provider

If you don’t specify a site parameter, Salesforce sends the user to either a standard portal if one is set up, or the standard application if not.

#### See Also

- [Add Functionality to an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_addl_params.htm&release=264.0.0&type=5 "After you set up single sign-on (SSO) with an authentication provider, Salesforce generates several client configuration URLs, such as the Single Sign-On Initialization URL. These client configuration URLs support request parameters, which you can use to add functions to your authentication provider. For example, use these parameters to get customized permissions from the third party or direct users to a specific location after authenticating.")