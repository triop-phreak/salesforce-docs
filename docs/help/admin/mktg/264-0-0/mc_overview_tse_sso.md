---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a494fd3a39dd51b0c35c817ae785d467edfca9f8a67f318b42302dae1fa19fa
title: Generate Tenant-Specific Single Sign-On Metadata for Multiple Tenants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_tse_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_tse_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ef1e71ffc5f5c3cf6574bc93b2b5afff32644ec85b84917981193d6d3ffa1d1
description: Configure a globally unique, tenant-specific service provider ID to use multiple Marketing Cloud Engagement tenants with the same identity provider (IdP) for single sign-on (SSO). You can request a tenant-specific endpoint entity ID for each tenant that you manage.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Generate Tenant-Specific Single Sign-On Metadata for Multiple Tenants

Configure a globally unique, tenant-specific service provider ID to use multiple Marketing Cloud Engagement tenants with the same identity provider (IdP) for single sign-on (SSO). You can request a tenant-specific endpoint entity ID for each tenant that you manage.

Use the same IdP metadata for all Marketing Cloud Engagement tenants. The tenant-specific service provider entity ID is unique for each account.

1. From Setup, in the Quick Find box, enter security settings, and then select **Security Settings**.
2. Click **Use Tenant Specific SP Entity ID**.
3. Click **Download Metadata**.
4. Import the metadata into the service provider connection configuration page for your IdP.

After you import the metadata into your IdP’s configuration, [activate SSO](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_enable_saml_task.htm&language=en_US) for each tenant. Your account must be enabled with SSO and must use a federation ID value that matches the value provided by your IdP.