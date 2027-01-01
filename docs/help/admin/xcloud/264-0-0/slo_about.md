---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f462efa3593cec2ddf12a5f32580b159358ad11eac74ba4f5933529e9701b76
title: Single Logout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/slo_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.slo_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a2d4516c15cb19aa1d2e2674af316daeba5ffc13fb70168dbe92bb35e11c22f
description: With single logout (SLO), users can log out from the identity provider and the service provider by logging out from either of them. Whether Salesforce is the service provider or identity provider, you can enable SLO with SAML or OpenID Connect. SLO can increase security and save users time by removing manual logout from every individual application.
products:
  - Security
release: "264"
---
# Single Logout

With single logout (SLO), users can log out from the identity provider and the service provider by logging out from either of them. Whether Salesforce is the service provider or identity provider, you can enable SLO with SAML or OpenID Connect. SLO can increase security and save users time by removing manual logout from every individual application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14076e53">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14076e53 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14076e53 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14076e53 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14076e53 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;"> Modify All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

SLO can be initiated from either the service provider or identity provider. For example, if Salesforce is the identity provider, users can log out from Salesforce to automatically log out of service providers using single sign-on (SSO). Alternatively, users can log out from a service provider to also log out of Salesforce.

To use SLO, identity providers and service providers must be configured for SSO and registered for SLO.

Salesforce currently supports front-channel SLO only, meaning that SLO redirects must occur in the same browser. Salesforce doesn’t support SLO across different browsers. Your users are only logged out of their registered apps if they explicitly log out of an external client app or connected app through a browser. If a browser session expires, users aren’t logged out of the other apps registered for SLO.

Salesforce supports these protocols.

- SAML SLO as an identity provider or service provider
- OpenID Connect SLO as an identity provider or relying party

- **[Configure SAML Single Logout with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_saml_sp_configuring.htm&release=264.0.0&type=5)**  
    Configure single logout (SLO) for a SAML identity provider. With SAML SLO, users can log out of either Salesforce or the identity provider to log out of both of them.
- **[Configure OpenID Connect Single Logout with Salesforce as the Relying Party](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_oidc_rp_configuring.htm&release=264.0.0&type=5)**  
    Configure single logout (SLO) for an authentication provider acting as the OpenID Connect provider. With OpenID Connect SLO, users can log out of either Salesforce or the OpenID Connect provider to log out of both of them.
- **[Configure SAML Single Logout with Salesforce as the Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_saml_idp_configuring.htm&release=264.0.0&type=5)**  
    Configure single logout (SLO) for a SAML service provider. With SAML SLO, users can log out of either Salesforce or the service provider to log out of both of them.
- **[Configure OpenID Connect Single Logout with Salesforce as the OpenID Connect Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_oidc_idp_configuring.htm&release=264.0.0&type=5)**  
    Configure single logout (SLO) for an existing connected app acting as the OpenID Connect relying party. With OpenID Connect SLO, users can log out of either Salesforce or the relying party to log out of both of them.
- **[SAML Session Index Support](https://help.salesforce.com/s/articleView?id=xcloud.slo_saml_session_index.htm&release=264.0.0&type=5)**  
    Salesforce supports session index parameters in requests and responses with SAML single logout (SLO). When a user logs out of a connected app registered for SAML SLO, the session index parameter is required to identify which user session to end.