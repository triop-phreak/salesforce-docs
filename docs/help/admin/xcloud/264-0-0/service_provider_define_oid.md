---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 856182f4b6963d89b13f2d23235d88ea03b14761ac9eea260517d4683d267fc2
title: Salesforce as an OpenID Connect Identity Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/service_provider_define_oid.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.service_provider_define_oid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53e5ba270a16bf0bc3ca0f2e4a9c77fd8fbabf09d05fcb98485bbcd53d2cc758
description: Unlike SAML single sign-on (SSO), when integrating service providers with OpenID Connect, or relying party,you don’t enable Salesforce as an identity provider. You can integrate the service provider, as a connected app with OpenID Connect. Your org can then authenticate users so that they can log in to the relying party.
products:
  - Security
release: "264"
---
# Salesforce as an OpenID Connect Identity Provider

Unlike SAML single sign-on (SSO), when integrating service providers with OpenID Connect, or relying party,you don’t enable Salesforce as an identity provider. You can integrate the service provider, as a connected app with OpenID Connect. Your org can then authenticate users so that they can log in to the relying party.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108387e71">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108387e71 ">Define and modify identity providers and service providers:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108387e71 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Create a Connected App

See [Integrate Service Providers as Connected Apps with OpenID Connect](https://help.salesforce.com/articleView?id=connected_app_create_openid_connect.htm&language=en_US).

## Review and Edit Service Provider Details

- [Reconfigure your connected app](https://help.salesforce.com/articleView?id=connected_app_edit_reconfigure.htm&language=en_US).
- [Restrict user access to trusted IP ranges](https://help.salesforce.com/articleView?id=connected_app_edit_ip_ranges.htm&language=en_US).
- [Add custom attributes](https://help.salesforce.com/articleView?id=connected_app_edit_custom_attributes.htm&language=en_US).
- [Delete your connected app](https://help.salesforce.com/articleView?id=connected_app_delete.htm&language=en_US).

## Manage Profiles and Permission Sets

See [Manage Access to a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage.htm&language=en_US).