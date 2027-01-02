---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b8c418ba6fd4cc14a6128984c0db466b4a46f1209b198b4a324ac43e542a751
title: Create and Manage Sites for Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/site-development/b2c-managing-sites-for-dev.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-managing-sites-for-dev.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d91441ac5ecd23b25002c2d92da278796d9c5e963c6b82fc116e5619ff0bd13d
products:
  - B2C Commerce
---
# Create and Manage Sites for Development

Create and manage sites to test the storefronts you develop.

## List Sites and Manage Cartridge Paths with the B2C Commerce CLI

Use the B2C Commerce CLI to list sites and edit cartridge paths from your terminal. To install the tool and authenticate, see [Agentic B2C Developer Toolkit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/b2c-developer-tooling.md).

```bash
# List all storefront sites on the instance
b2c sites list

# List the cartridge path for a site (or Business Manager)
b2c sites cartridges list --site-id RefArch
b2c sites cartridges list --bm

# Add a cartridge to a site's cartridge path
b2c sites cartridges add my_cartridge --site-id RefArch
b2c sites cartridges add my_cartridge --site-id RefArch --position first
b2c sites cartridges add my_cartridge --site-id RefArch --position after --target app_storefront_base

# Remove a cartridge
b2c sites cartridges remove my_cartridge --site-id RefArch
```

For the full command reference, see [Sites Commands](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/sites.html) in the Agentic B2C Developer Toolkit documentation.

## Create a Site in Business Manager

When you create a site in Business Manager, the site contains no content or business data such as, products, prices, or features. Add data and images as part of your customization.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Sites** > **Manage Sites**.

    Use the sort buttons to list your sites in the order that you want them to appear.

2.  Click **New.**

3.  On the New Site page, enter the following information:

    - ID - Name the site up to 32 alphanumeric characters. You can't use spaces or special characters, but use hyphen and underscore characters.

      **important:** Don’t use the same ID for a shared library and a site. Doing so can cause unexpected errors. When you create a site in Business Manager, Salesforce recommends that you use a unique site name. Using unique site names helps prevent potential issues with processes running on the platform.

    - Currency - Select a default currency for the site. Multiple currencies are supported for a single site, but only one currency is the default.
    - Taxation - Select Net or Gross. U.S. sites usually require Net. and EMEA/Asia sites usually require Gross.
    - Description - Enter a description for the site.

4.  Click **Apply**.

    The site is created with the General, Settings, Cache, and Security tabs active. The system also creates directories for storefront-specific data (for example, images) and a domain for the new store on the server database.

    **note:** To develop on this site, you must have access privileges.

The next step is to disable page caching for the site, to immediately see changes made during development.

## Disable Page Caching for Development

Disable page caching for your site to immediately see changes made during development. Typically, you disable page caching only for sandbox instances, never for development or production instances.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Sites** > **Manage Sites** > **_site_** > **Cache**.

    If you are developing a Business Manager extension instead of a new site, select **Administration** > **Sites** > **Manage Sites** > **Business Manager** > **Cache** .

2.  On the General tab of the Manage Sites page, for Instance Type, select **Sandbox/Development.**

3.  For Time to live (TTL) of static content, enter `0`.

4.  Deselect **Enable page caching**.

5.  Click **Apply**.

If you are working with SFRA, you already have a catalog assigned to the site, so the next step is to generate a search index. If you are developing a custom site, the next step is to assign a catalog.

## Assign Catalog and Locale

Assign a catalog for your site so that it has products and categories to display. Before creating your own site catalog, assign an existing catalog as a placeholder to get started.

1. Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Products and Catalogs** > **Catalogs**.

2. Select **edit** on an existing catalog.

3. Select **Site Assignments** and select your newly created site. Click **Apply**

4. Select **_site_** > **Merchant Tools** > **Site Preferences** > **Locales**

5. Enable locales for your site and set one as the default. Click **Apply**

## Generate Search Indexes

In B2C Commerce Business Manager, create stop words and synonyms, modify guided search ranking, view statistics, view index documents along with their indexed fields, and rebuild indexes. Manage the capabilities of full text search indexes.

The search index uses one index for each index type: Product, Spelling, Content, Synonym, and Suggest. This index contains all localized and non-localized data for all storefront locales.

Dependencies between indexes require that some indexes are built together.

**note:** Run test queries on the product index.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Search** > **Search Indexes**.

2.  On the Search Indexes page, click the **Language Options** link to configure language specific stemming, and term completion and correction settings.

    If search isn’t required for the locale, exclude locales from the indexing process.

3.  On the Search Indexes page, if no full-text index has been built yet or you want to update an index, select one or more indexes using the checkboxes and click **Rebuild.**

    All index updates are performed asynchronously in the background for all locales. Old indexes remain operational until new indexes are ready.

    Progress information for the rebuild appears in the Status field.

4.  On the Search Indexes page, click the index type you want to manage, for example, click the **Product Index**.

    The Search Indexes details page that opens is where you manage full-text search indexes that are used in your site to fulfill search requests. This table shows the tabs that appear for each index type:

    | Index Type   | Tabs                                               |
    | ------------ | -------------------------------------------------- |
    | Product      | General, Sorting Attributes, Statistics, Documents |
    | Spelling     | General, Statistics, Documents                     |
    | Content      | General, Sorting Attributes, Statistics, Documents |
    | Synonym      | General, Statistics, Documents                     |
    | Suggestion   | General, Statistics, Documents                     |
    | Active Data  | General, Statistics, Documents                     |
    | Availability | General, Statistics, Documents                     |

5.  On the Search Indexes details page (Product Index page, for example), on the General tab, set the indexing mode for your storefront.

    Updates: Enable **Scheduled Index Rebuild** or **Incremental Index Updates**

    Indexing Mode: Select **Compact - Production** or **Verbose - Development**

6.  Click the **Sorting Attributes** tab (on the Product Index page) to add sorting attributes that are called directly from a pipeline.

    Only required for sorting attributes that aren’t used by the sorting rules feature.

7.  To view information about all indexed terms, click the **Statistics** tab. On this page you see:

    - Index summary: Number of indexed elements and the specific indexed fields.
    - Term frequency: By term and locale (for example, de_DE, default, en_US, and en_CA).
    - Dictionaries: By locale, where you can click **Analyze Terms** to analyze terms by locale.

8.  To see indexing information for a specific product, click the **Documents** tab.

## Disable a Site in Business Manager

Disable a site to test the offline maintenance page, to perform offline maintenance, or discontinue a microsite created around an event or product line.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Sites** > **Manage Sites**.

2.  Click **Site Name**.

3.  On the General tab on the Manage Sites page, in the Status list, select **Maintenance.**

4.  Click **Apply**.

5.  To confirm that the site is disabled, click **Storefront** on the main menu.

    Only the offline maintenance page for the site appears.

## View the Storefront

Open the current site storefront in a new tab from within Business Manager.

1.  On the main menu, click **Storefront**.

    If a site is selected, the storefront opens.

2.  Select the desired site.

    The storefront opens.

## Create a Hostname Allowlist

Provide a list of allowed hostnames to protect your site from certain host header attacks.

A B2C Commerce instance responds to a request only when the instance owner added the hostname to the allowlist. B2C Commerce-provided instance hostnames (`your.instance.hostname.example.com`) are always valid. You don’t have to add them to the allowlist explicitly.

**note:** This feature doesn't apply to hostnames in storefront sites.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Sites** > **Manage Sites**.

2.  On the Storefront - Sites page, click the **Manage the Business Manager site**.

3.  On the Sites-Site - Settings page, click the **Hostnames** tab.

    A list of allowed hostnames appears. B2C Commerce hostnames and configured hostname aliases are automatically included.

4.  Enter up to ten hostnames.

    If you want to access Business Manager with a customer-specific hostname (for example, `staging.customer.com`), add this hostname to the list of allowed hostnames. If you don't add the hostname, some Business Manager modules (for example, the Promotions or Coupons modules) display an error message.

## Continuing Development of a Storefront in Production

If you are updating or maintaining a site in production, import the contents of the production instance into your sandbox.

**note:** Salesforce recommends that you use a subset of your data in your sandboxes as sandboxes don't provide equivalent machine resources as a production instance. If you use the full data set in a sandbox instance, you'll run into performance issues, including but not limited to, long running search indexing and higher CPU usage due to large amounts of garbage collection.

For information on importing data into your sandbox from a production instance, see [Using Site Import/Export to Copy Instances](https://help.salesforce.com/s/articleView?id=cc.b2c_using_site_import_export_to_copy_instances.htm).

Custom jobs created for the production instance aren't run automatically on the sandbox, because doing so without checking or changing the job configuration can cause problems. Instead, custom jobs can still be run manually from within Business Manager.
