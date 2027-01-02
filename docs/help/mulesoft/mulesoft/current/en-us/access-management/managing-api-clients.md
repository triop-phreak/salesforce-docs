---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d7f7e86e17521f2dc1917c05b3ca3b952d2409e3474337e316fbb5e34c5d89ba
title: Client Management in Anypoint Platform
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/managing-api-clients.md
canonical_url: https://docs.mulesoft.com/access-management/managing-api-clients
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d5f93182e9dd2c8699a4373accb3b7d6ee009546b1a8d43f63efcd29d8d07c0e
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Client Management in Anypoint Platform

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure up to 25 external client providers in Anypoint Platform to authorize API client
applications. Apply OAuth 2.0 policies to protect your APIs, using your chosen OAuth 2.0 provider.
This enables you to centralize and scale client authorization across environments.

## Supported OAuth 2.0 Providers

To configure client management on Anypoint Platform for supported providers, you must have an
identity provider (IdP) account with the provider to use.

You can configure these OAuth 2.0 providers:

- [OpenAM version: 14](https://docs.mulesoft.com/access-management/conf-client-mgmt-openam-task)

- [PingFederate versions: 6 through 8](https://docs.mulesoft.com/access-management/conf-client-mgmt-pf-task)

- [Dynamic Client Registration-compliant client providers](https://docs.mulesoft.com/access-management/configure-client-management-openid-task)

  - [Microsoft Entra ID Client Management](https://docs.mulesoft.com/access-management/configure-client-management-entra-id)  
    Dynamic Client Registration-compliant identity providers must conform to the
    [OpenID Connect Client Registration 1.0 incorporating errata set 1](https://openid.net/specs/openid-connect-registration-1_0.html).

## Multiple Client Providers

You can configure more than one client provider and
[associate the client providers with different environments](https://docs.mulesoft.com/access-management/environments#add-an-idp-to-an-existing-environment).

If you configure multiple client providers after you create environments, you can associate the new
client providers with the environment. Review the existing client configuration before reassigning
client providers to avoid any downtime with existing assets or APIs.

## Delete a Client Provider

When you delete a client provider from your root organization, the client provider is no longer
available in environments that used it. Also, assets or APIs that used the client provider can no
longer authorize users who want to access them.

> [!WARNING] Before you delete a client provider, make sure that you don’t have APIs, assets, or
> environments that depend on the client provider or you will lose functionality. For example, any
> APIs that depend on the client provider can no longer authenticate user access.

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  In the **Business Groups** menu, select your root organization.

4.  In the Access Management navigation menu, click **Client Providers**.

5.  Click the name of the client provider you want to delete.

6.  In the client provider’s page, click **Delete**.

7.  Enter the name of the client identity provider name.

8.  Click **Delete**.

## See Also

- [OpenID Connect Client Registration 1.0 incorporating errata set 1](https://openid.net/specs/openid-connect-registration-1_0.html)

- [Configuring OpenAM Client Providers in Anypoint Platform](https://docs.mulesoft.com/access-management/conf-client-mgmt-openam-task)

- [Configuring PingFederate Client Management in Anypoint Platform](https://docs.mulesoft.com/access-management/conf-client-mgmt-pf-task)

- [Configuring OpenID Connect Client Management in Anypoint Platform](https://docs.mulesoft.com/access-management/configure-client-management-openid-task)

- [Migrate Client Applications for APIs with External Client Providers in API Manager](https://docs.mulesoft.com/api-manager/latest/migrate-client-apps#migrate_with_external)
