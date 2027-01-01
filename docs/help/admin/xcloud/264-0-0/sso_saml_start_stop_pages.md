---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb3c3ede0af887831b463b370c04375ef32928b885cc09ef7820b64b1747961e
title: Customize SAML Start, Login, Logout, and Error Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_saml_start_stop_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_start_stop_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb846dc6ad3ef4f68e1735d3850406aa198e122d961ec0d66dd59c0da7ccc222
description: When you configure SAML single sign-on (SSO) into Salesforce, you define URLs for the pages users see throughout the SSO flow. Your identity provider can provide the URLs for the start, login, and logout pages. Or you can provide your own URLs for these pages. You can also specify a custom error page.
products:
  - Security
release: "264"
---
# Customize SAML Start, Login, Logout, and Error Pages

When you configure SAML single sign-on (SSO) into Salesforce, you define URLs for the pages users see throughout the SSO flow. Your identity provider can provide the URLs for the start, login, and logout pages. Or you can provide your own URLs for these pages. You can also specify a custom error page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Federated Authentication is available in: <strong>All</strong>
              Editions</p>
            <p>Delegated Authentication is available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Authentication Providers are available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110368e97">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110368e97 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110368e97 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110368e97 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110368e97 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Modify All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

You can customize these pages for SAML SSO using external identity providers.

- Identity Provider Login Page—In service provider-initiated SSO, the page where the user is sent for login after trying to access the service provider. The URL for this page must support service provider-initiated SSO and be able to receive SAML requests. Define the URL using the ssoStartPage parameter, or enter a URL in Identity Provider Login URL. If you specify a login page, we recommend that you also specify a logout page.
    
    You can use the RelayState parameter to control where users are directed after successful login.
- ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note If you use the RelayState parameter, maintain its state to send back to the service provider, as recommended in the SAML 2.0 specification. For example, if your identity provider modifies the RelayState, such as with URL-decoding, the identity provider must echo back the original RelayState to the service provider. Re-encode the relay state before returning it.
- Custom Logout Page—The page the user is redirected to when they click the Logout button or when the user’s session expires. To control where the user is redirected, specify a URL for the logout page in Custom Logout URL.
    
    The default logout page is https://MyDomainName.my.salesforce.com.
    
    Or if you [Configure SAML Single Logout with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_saml_sp_configuring.htm&release=264.0.0&type=5 "Configure single logout (SLO) for a SAML identity provider. With SAML SLO, users can log out of either Salesforce or the identity provider to log out of both of them."), specify a logout page in Identity Provider Single Logout URL.
- Custom Error Page (optional)— The page the user is redirected to if a SAML login error occurs. Specify an error page in Custom Error URL. The error page must be publicly accessible, like a public site Visualforce page. The URL can be absolute or relative.

You can set these values when [Configure SSO with Salesforce as a SAML Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml.htm&release=264.0.0&type=5 "Configure your Salesforce org or Experience Cloud site as a service provider with SAML single sign-on (SSO). With this SAML configuration, your users can log in to Salesforce with credentials from an external identity provider."). Here’s the order of precedence.

1. Session cookie. If you already logged in to Salesforce and a cookie still exists, SSO uses the login and logout pages specified by the session cookie.
2. Values passed in from the identity provider.
3. Values specified on the Single Sign-On Settings Setup page.

If you decide not to specify these values on the Single-Sign-On Settings Setup page, share them with your identity provider. The identity provider uses these values in either the login URL or the SAML assertion.

- `ssoStartPage`–The page that the user is redirected to when trying to log in. This value is the SAML identity provider’s login page. The user is directed to this page when requesting a protected resource in Salesforce without an active session.
- `startURL`–The URL to direct the user to when SSO completes successfully. The URL can be absolute, for example, https://yourInstance.salesforce.com/001/o. Or it can be relative, for example, /001/o.
    
    You can also use the `RelayState` parameter to control where users are redirected after a successful login. If you use the `RelayState` parameter, make sure that you maintain its state to send back to the service provider, as recommended in the SAML 2.0 specification. For example, if your identity provider modifies the relay state, such as with URL-decoding, the identity provider must echo back the relay state to the service provider. Reencode the relay state before returning it.
- `logoutURL`–The URL where you want the user to be directed when they click the **Logout** button in Salesforce. The default is https://salesforce.com.

Here’s an example of an `<AttributeStatement>` that contains both the ssoStartPage and logoutURL:

```
<saml:AttributeStatement>
   <saml:Attribute Name="ssoStartPage" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
      <saml:AttributeValue xmlns:xs="http://www.w3.org/2001/XMLSchema" 
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:anyType">
              http://www.customer.org
      </saml:AttributeValue>
   </saml:Attribute>

   <saml:Attribute Name="logoutURL" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:uri">
      <saml:AttributeValue xmlns:xs="http://www.w3.org/2001/XMLSchema" 
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">
              https://www.salesforce.com
      </saml:AttributeValue>
   </saml:Attribute>
</saml:AttributeStatement>
```

#### See Also

- [SAML SSO with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_setting_up.htm&release=264.0.0&type=5 "SAML is an open-standard authentication protocol that Salesforce uses for single sign-on (SSO) into a Salesforce org from a third-party identity provider. You can also use SAML to automatically create user accounts with Just-in-Time (JIT) user provisioning.")