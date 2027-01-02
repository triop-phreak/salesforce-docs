---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29017be6b389cfbd14fc568c5987e070e1e8eab90327c4568b56b91b80663166
title: Installed Package Definitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/installed-packages-definitions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/installed-packages-definitions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 797f3c9e2e3ba84a5ef3b9cb292fd5cb448760f754c5d8a30fc8a5bac853d75e
products:
  - Marketing Cloud Engagement
---
# Installed Package Definitions

- Component

  - : An installed package comprises one or more components. Each component contains basic configuration details for the API integration or app that you’re creating.

- Enhanced Package

  - : Installed Packages offer OAuth 2.0 flows for public apps, web apps, and server-to-server API integrations. They also offer single server-to-server integration to work on behalf of all your business units. All installed packages created after August 1, 2019 are enhanced packages.

- JWT signing secret

  - : Use the JWT signing secret on the installed package to validate the signature for the JWT. Journey Builder also uses the JWT signing secret from the package containing the activity as the default signing key for the JWT. The JWT signing secret was called App Signature in App Center.

- Legacy Package

  - : One of two types of installed packages. All installed packages created before the Marketing Cloud Engagement January 2019 release are legacy packages. All installed packages created after August 1, 2019 are enhanced packages. Legacy packages use legacy functionality and can make requests to legacy endpoints, such as v1/requestToken for authentication.

- Package

  - : A bundling of one or more components, including apps, Journey Builder entry sources and activities, and API Integrations. A package is installed from AppExchange or created in Marketing Cloud Engagement.

- Package ID

  - : Unique identifier for the package. The package ID was called App ID in App Center.

- Public App Integration

  - : A type of OAuth 2.0 API integration in enhanced packages. A public app allows applications that can’t securely store a client secret to integrate with Marketing Cloud Engagement on behalf of an end user using the intersection of the app’s and the user’s permissions. Examples of public apps include a single-page application or a native mobile application.

- Scope

  - : Your package only accesses the scope you specify when creating the package. Scope was called Data Access in App Center.

- Server-to-Server Integration

  - : A type of OAuth 2.0 API integration in enhanced packages. A server-to-server integration performs tasks on behalf of the integration without an end-user context, user interaction, or user interface.

- Source Account

  - : Name of the business unit that created this package.

- Status

  - : The status of the package. Possible values are `In Development` (for packages that aren't on AppExchange) and `Published` (for packages that are available on AppExchange).

- Tenant

  - : Depending on your [tenant type](https://help.salesforce.com/articleView?id=mktg.mc_overview_tenant_types.htm), your top-level Enterprise account and its business units, your Core account, your top-level Agency account, or your Client account.

- Tenant-specific endpoint (TSE)

  - : An endpoint that uses a tenant-specific subdomain. There are three types of TSEs for APIs: Auth Base URI (`https://YOUR_SUBDOMAIN.auth.marketingcloudapis.com`), REST Base URI (`https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com`), and SOAP Base URI (`https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com`).

- Tenant-specific subdomain, or subdomain

  - : A unique system-generated 28-character string that represents a customer’s tenant.

- Type

  - : The type of package. Possible values are `Custom` (if you or another user in your enterprise created this package) and `Third Party` (if the package came from AppExchange or an external website).

- Unique Key

  - : This read-only key is auto-assigned to custom Journey Builder activities and events when they’re created. Journey Builder automatically uses this value as the `applicationExtensionKey` on the activity and overrides the `applicationExtensionKey` in the config.json if it’s incorrect.

- Web App Integration

  - : A type of OAuth 2.0 API integration in enhanced packages. A web app allows applications that can securely store a client secret to integrate with Marketing Cloud Engagement on behalf of an end user using the intersection of the app’s and the user’s permissions.

## Related Items

- [Your Subdomain and Your Tenant's Endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/your-subdomain-tenant-specific-endpoints.md)
