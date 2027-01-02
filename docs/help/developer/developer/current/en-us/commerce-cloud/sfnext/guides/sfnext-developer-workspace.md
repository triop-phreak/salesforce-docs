---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38f3038b1bd557de57ca7e90b4c13b99b4b506a182c9b41d5953026c64f9349d
title: Manage the Storefront Development Workflow in Business Manager (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-developer-workspace.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-developer-workspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43dd3830ead125f2fe1f0373897e37f62ee37d610f1ef42e31bb5ee59bcc8fa3
products:
  - B2C Commerce
---
# Manage the Storefront Development Workflow in Business Manager (Beta)

Manage storefronts in one place with the Developer Workspace beta. Handle storefront environments, environment variables, redirects, and bundle deployments from the storefront's page in Business Manager. Manage these Managed Runtime resources in Business Manager instead of Runtime Admin as part of the storefront development lifecycle. Monitor the performance of staging and production environments for real-world usage, including Core Web Vitals. Admins assign read, write, and delete permissions for each storefront's resources, such as environments, environment variables, deployments, and redirects. On the Management Interface page, admins select the user interface and the API for that storefront. Admins select the legacy Runtime Admin interface or the new Business Manager interface.

**important:** Developer Workspace is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Manage Environments from the Storefront

View the environments for your storefront in **Administration > Sites > Storefronts > _Your Storefront_**. Create, update, and delete environments in your B2C Commerce instance. Update settings for each environment. View and manage environment variables for your deployed storefronts.

![Storefront detail page showing available environments](https://developer.salesforce.com/docs/media/sfnext/sfnext-storefront-overview-tab.png '{"class": "image-xl"}')

## Manage Deployments

View uploaded bundles in the storefront's **Bundles** tab, start deployments, track deployment progress, and review deployment history.

![Bundles tab for a storefront](https://developer.salesforce.com/docs/media/sfnext/sfnext-bundles.png '{"class": "image-xl"}')

## Monitor Storefront Performance

For an environment that's marked as production, analyze Core Web Vitals and identify bottlenecks and ways to improve storefront performance. To view performance metrics, add a zone and a hostname. See [Production Environments](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-overview.md#production-environments).

![Monitoring tab for a storefront environment](https://developer.salesforce.com/docs/media/sfnext/sfnext-monitoring-tab.png '{"class": "image-xl"}')

## User Roles and Permissions

In Business Manager, go to **Administration > Organization > Roles & Permissions** and set permissions for a role and one or more storefronts. These permissions specify the actions that a role can take. Permissions apply to environments, environment variables, bundle deployments, URL redirects, and UI and API selection.

![Storefront roles and permissions](https://developer.salesforce.com/docs/media/sfnext/sfnext-roles-perms.png '{"class": "image-xl"}')

## Access to Runtime Admin

During the beta, Developer Workspace in Business Manager and Runtime Admin are both available. Use either interface to manage storefront operations, such as environments and deployments. Runtime Admin will be deprecated in a future release.

## See Also

- [Migrate to the Storefront Developer Workspace (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-migration.md)
- [Manage Roles and Permissions for Your Storefront in Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-users.md)
- [Manage Your Environments in Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-environments.md)
- [Deploy Your Storefront from Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-deployments.md)
