---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 206c7fa83516afd2c17cb0df1eb5de81280076524a5a7b4be785be14ad42223b
title: Link an Existing Storefront to B2C Commerce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-link-storefront.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-link-storefront.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7d6b2bb372a5431401d33aa1702dcd0c57f503cded67b7b0b98f181c5c76034
products:
  - B2C Commerce
---
# Link an Existing Storefront to B2C Commerce

Link storefronts that were created outside Business Manager, such as Composable Storefront (PWA Kit) and Storefront Next storefronts created with the Managed Runtime API or CLI. Linking makes those storefronts available in Page Designer and Storefront Preview. It also protects access while they're in development and syncs their site preferences to the Managed Runtime (MRT) data store. The storefront link makes the MRT environment and storefront data available so that Page Designer and Storefront Preview can identify which environment to associate with the storefront and site.

Use this option only for a Managed Runtime project that isn't already linked to another B2C Commerce instance. To move a storefront that's already linked elsewhere, export and import it instead. See [Site Import/Export to Copy Instances and Development Testing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_site_import_export_to_copy_instances.htm&type=5) in _Salesforce Help_.

## Prerequisites

Business Administrator role in Account Manager or a role for the Business Manager Module and Organization context with read-write access to storefronts. See [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&type=5) in _Salesforce Help_.

## Steps

To link a storefront to B2C Commerce:

1.  In Business Manager, click the App Launcher ![App Launcher](https://developer.salesforce.com/docs/media/sfnext/shared/appLauncher.png), and then select **Administration > Sites > Storefronts**. Click **Add Existing Storefront**, and then select **Link a Storefront from Managed Runtime**.

    Managed Runtime (MRT) projects that aren't already linked to an instance appear.

2.  Select one or more projects to link.

    ![Link an existing project to B2C Commerce](https://developer.salesforce.com/docs/media/sfnext/sfnext-link-existing.png '{"class": "image-lg"}')

3.  Optionally, edit the storefront name and the associated sites.
4.  Click **Link**.

## See Also

- [Managed Runtime (MRT) Data Store](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-data-store.md)
