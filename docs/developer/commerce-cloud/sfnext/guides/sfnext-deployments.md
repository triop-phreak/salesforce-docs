---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ca936516ac507e130c239822f63aabf45ee06e470aac6f9e185b572ec264ea5
title: Deploy Your Storefront from Business Manager (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-deployments.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-deployments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf0c12478bebb7e62e6185cecdde1afc67b9a5b26a2c8e025cf1ce282a753792
products:
  - B2C Commerce
---
# Deploy Your Storefront from Business Manager (Beta)

In Business Manager, upload bundles, deploy them to your Managed Runtime environments, and track deployment progress.

**important:** Developer Workspace is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Prerequisites

- A B2C Commerce account with the "Storefront Deployments" permission for the target storefront.
- At least one environment configured for your storefront. See [Manage Your Environments in Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-environments.md).
- A built storefront bundle. To create a bundle, see [Manage Deployments in Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-push-mrt-auto.md#manage-deployments-in-business-manager-beta).

## View and Manage Bundles

1. In Business Manager, go to **Administration > Storefronts > _Your Storefront_**.
2. Click **Bundles**.

The **Bundles** page lists the bundles, including the bundle name, creation date, and the environment where the bundle is deployed.

From the **Bundles** page:

- Deploy a bundle.
- Delete a bundle.
  **note:** Deleting a bundle that's deployed doesn't affect the running environment. The environment continues to serve the deployed bundle until a new deployment replaces it.
- Download a bundle. Click the dropdown menu next to the bundle, and then select **Download**.
- Copy a bundle ID. Click the dropdown menu next to the bundle, and then select **Copy Bundle ID**.
- Filter the deployments list by status. Click the status picklist, and then select a status, such as `Failed`.

![Bundles tab for a storefront](https://developer.salesforce.com/docs/media/sfnext/sfnext-bundles.png '{"class": "image-xl"}')

When you deploy a bundle, the page shows deployment progress in real time. The page keeps updating until the deployment completes or fails.

**note:** Deployments run in the background. Leave the page, and then return to the environment page to check the status.

## View Deployment History

To view deployment history for the storefront, click **Activity**. The **Deployments** page lists past and current deployments, including the deployed bundle, the user who started it, and the outcome. Filter deployment activity by date range, deployment status, or user.

## Deployment Notifications

Set up deployment email notifications in Runtime Admin. See [Deployment Notifications](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md) in the _Composable Storefront Guide_.

## Next Steps

- [Launch Your Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-launch-storefront.md)
