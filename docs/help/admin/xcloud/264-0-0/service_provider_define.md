---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b45695ec3a5a563355cb6096e96e2824a0ce5f76753db72a4b3e3266eb37391
title: Integrate Service Providers as SAML-Enabled Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/service_provider_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.service_provider_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd79a7745ba01685a688fcc2776e3fa8ad24fa5a7eb106cfe6b0d84064fc9138
description: To configure SAML single sign-on (SSO) with Salesforce as an identity provider, integrate a service provider by using the external client apps framework or the connected apps framework. With this SSO configuration, users log in to the service provider by using the same credentials that they use to log in to your Salesforce org or Experience Cloud site. To change your service provider details, edit your app. Control which users can access your app by managing profiles and permission sets.
products:
  - Security
release: "264"
---
# Integrate Service Providers as SAML-Enabled Apps

To configure SAML single sign-on (SSO) with Salesforce as an identity provider, integrate a service provider by using the external client apps framework or the connected apps framework. With this SSO configuration, users log in to the service provider by using the same credentials that they use to log in to your Salesforce org or Experience Cloud site. To change your service provider details, edit your app. Control which users can access your app by managing profiles and permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96322e71">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96322e71 ">Define and modify identity providers and service providers:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96322e71 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

The external client apps framework is the new generation of the connected apps framework. It solves many of the shortcomings of the connected apps framework. Check out [Comparison of Connected Apps and External Client Apps Features](https://help.salesforce.com/s/articleView?id=xcloud.connected_apps_and_external_client_apps_features.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note For SAML, the external client apps framework currently supports only Metadata API configuration.

## Integrate the Service Provider as an External Client App

A SAML-enabled external client app consists of three main metadata components: a parent [ExternalClientApplication](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_externalclientapplication.htm) component, an [ExtlClntAppConfigurablePolicies](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntappconfigurablepolicies.htm) component, and an [ExtlClntAppSamlConfigurablePolicies](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_extlclntappsamlconfigurablepolicies.htm) component.

For steps to create and edit these components, see [Integrate a SAML SSO Service Provider as an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5&language=en_US).

## Integrate the Service Provider as a Connected App

To create a SAML configuration, see [Integrate Service Providers as Connected Apps with SAML 2.0](https://help.salesforce.com/articleView?id=connected_app_create_saml_sso.htm&language=en_US).

To review and edit service provider details, see these resources.

- [Reconfigure your connected app](https://help.salesforce.com/articleView?id=connected_app_edit_reconfigure.htm&language=en_US).
- [Restrict user access to trusted IP ranges](https://help.salesforce.com/articleView?id=connected_app_edit_ip_ranges.htm&language=en_US).
- [Add custom attributes](https://help.salesforce.com/articleView?id=connected_app_edit_custom_attributes.htm&language=en_US).
- [Delete your connected app](https://help.salesforce.com/articleView?id=connected_app_delete.htm&language=en_US).

To manage profiles and permission sets, see [Manage Access to a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage.htm&language=en_US).

#### See Also

- [SAML Single Sign-On Flows](https://help.salesforce.com/s/articleView?id=xcloud.identity_provider_about.htm&release=264.0.0&type=5 "When you set up single sign-on (SSO) with Security Assertion Markup Language (SAML), you can initiate login from the service provider or the identity provider. Service provider-initiated login and identity provider-initiated login use different flows, but both result in the user being logged in to the service provider.")
- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)