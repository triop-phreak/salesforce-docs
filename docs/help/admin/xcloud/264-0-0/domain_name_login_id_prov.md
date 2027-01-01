---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d85fbec500eaab1596309e3e8c51510b69a01939b0cdff22ce172397cc5a3d80
title: Add Identity Providers to the My Domain Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_login_id_prov.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_login_id_prov.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b93bb43d230687481ccd94fb483729cc05aa413c90ef3cffda24576c4925e8f1
description: Users can authenticate with alternate identity provider options from your My Domain login page. If you enabled single sign-on (SSO) and configured SAML, or if you set up external authentication providers, you can display them on the login page. Users are sent to the identity provider’s login screen to authenticate and then redirected to Salesforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Identity Providers to the My Domain Login Page

Users can authenticate with alternate identity provider options from your My Domain login page. If you enabled single sign-on (SSO) and configured SAML, or if you set up external authentication providers, you can display them on the login page. Users are sent to the identity provider’s login screen to authenticate and then redirected to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18211e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18211e82 ">To customize a My Domain login page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18211e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Available authentication services include all providers configured as SAML SSO identify providers or external authentication providers, except Janrain. You can’t use Janrain for authentication from the login page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Authentication configuration settings apply to your org’s deployed and provisioned My Domains.

1. From Setup, in the Quick Find box, enter My Domain, and then select **My Domain**.
2. Under Authentication Configuration, click **Edit**.
3. Select the authentication services that you want to make available on the login page.
4. Save your changes.

You can list all your org’s available SSO identity providers on your login page. If you have several, consider setting up your login page with the Login Discovery page type.

#### See Also

- [Configure My Domain Settings](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_settings.htm&release=264.0.0&type=5 "Customize your login page with your brand and determine the user experience when they log into your Salesforce org via your My Domain.")
- [Customize Your My Domain Login Page with Your Brand](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_login_branding.htm&release=264.0.0&type=5 "My Domain gives you a point-and-click way to brand the page that prompts users to log in to your Salesforce org. You can replace the Salesforce logo with your own and change your background and login button colors. You can also display content to the right of your login form. Branding options apply to the entire login experience, including pages for users to verify their identity and reset passwords. They also apply to login flows.")