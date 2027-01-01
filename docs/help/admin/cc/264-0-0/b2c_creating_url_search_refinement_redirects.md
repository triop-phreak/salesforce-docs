---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c237a79a07e05c09ef064ead308531f9829d32982aa33b9cfcba24420f0643c0
title: Create URL Search Refinement Redirects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_url_search_refinement_redirects.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_url_search_refinement_redirects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f1d3dce201e7ed6b15121a321684082b2e001b1541f4f54ddb8c09649a75652
description: Creating URL search refinements in B2C Commerce is a multi-step process. Only add redirects for active URL search refinement.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create URL Search Refinement Redirects

Creating URL search refinements in B2C Commerce is a multi-step process. Only add redirects for active URL search refinement.

There are two types of changes for which you can create redirects: value changes, such as `blue` to `Blue`, and removal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The maximum number of configurable enabled URL search refinements is 30. The maximum number of enabled URL search refinements for a category/folder is 5. If more than 5 SEO enabled URL Search refinements exist, use the sorting provided at **Merchant Tools** | **SEO** | **URL Rules** | **Catalog URL** | **Enabled Category Search Refinement URLs** to change the position of the defined refinements to have the most relevant refinement on top.

Select the **URL Search Refinements tab** at **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Rules**. The top section enables you to manage the redirects, while the bottom section enables you to create redirects by comparing changes over time.

Create snapshots (manually or scheduled) that contain all search refinement values and the corresponding URL mappings for all enabled category and folder search refinements. A snapshot is automatically created after each search index replication, and as configured by the scheduled snapshot limitation.

The maximum number of snapshots created by schedule is five, and the maximum number of snapshots created automatically after search index replication is two.

See [Configuring SEO URLs](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_seo_urls.htm&release=264.0.0&type=5 "Optimizing site URLs for search engines improves user experience, rankings, linking functionality, and greatly increases site traffic.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Rules**. First, create your catalog and content search refinements.
    1. Click the [Catalog|Content URL](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_catalog_content_urls.htm&release=264.0.0&type=5 "Configure how your B2C Commerce SEO URLs are created for category URLs, category search refinement URLs, and product URLs.") tab.
    2. On the Catalog|Content URL tab, click **Edit Refinements**.
    3. Enter category|folder search refinements into the New Search Refinement field.
    4. Click **Apply**.
2. When you have enabled your site, configure mappings for out-dated search refinement URL mappings. Click the **URL Search Refinements** tab.
3. To enable search refinement redirects, click the **Enable Category/Folder Refinements for Redirects** button to enable URL search refinements.
    
    Perform this step infrequently.
    
    1. On the URL Search Refinement Redirects - Enable Category Search Refinements for Redirect page, select a search refinement in the Search Refinement field.
    2. Configure localization.
        
        - Localized: Use this if your site supports multiple languages and you want redirect mappings defined for each locale.
        - Not Localized: Use this if your site or search refinements are not localized and you want redirect mappings defined for all locales.
    3. Click **Enable Category/Folder Refinement**.
    4. Click **<<Back**.
4. To search for a refinement, on the URL Search Refinements tab, enter a value and click **Find**; or click **Find** with the Value field empty to view all mappings.
5. To configure a new SEO URL mapping:
    1. Select the **URL Search Refinements tab** at **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Rules**. Select the URL Type: **Category** or **Folder**.
    2. Select a refinement from the Enable Category/Folder Refinement field.
    3. Select a locale, if you have configured them.
    4. Enter the old (out-dated) mapping in the URL Search Refinement Value field.
    5. Enter the search refinement value to which you want to redirect in the Search Refinement Value field.
    6. Click **Apply**.
6. Schedule snapshots so you can track mapping differences.
    
    A snapshot file is created after the job runs and the created snapshot is different from the previously created snapshot. A snapshot contains all enabled category and folder search refinements for the corresponding URL type.
    
    1. On the URL Rules page, click the **URL Search Refinements** tab. In the URL Search Refinement Snapshots section, click **Configure Job**.
    2. On the URL Search Refinement Snapshots - Configure Job page, enable the job.
    3. Select the date and time and the interval (hours, days, weeks, or months).
    4. Click **Apply**.
    5. Click **<<Back**.
7. Click **Run Now** to create a snapshot immediately,
8. To compare snapshots:
    1. Click the **URL Search Refinements tab** at **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Rules**.
    2. In the URL Search Refinement Snapshots, select the first snapshot.
    3. Select the second snapshot, to be compared.
        
        All filters are disabled until two snapshots are selected.
        
        All mappings that have changed appear in the grid.
    4. Select the Storefront URL Type: **Catalog** or **Folder** (the default is Any).
    5. Select the LocalID, if available (the default is Any).
    6. Select the Refinement, for example, color or size (the default is Any).
    7. Select more or more comparison modes.
        
        Select **Equal** to view only values that are equal.
        
        Select **Added** to view only values that have been added.
        
        Select **Removed** to view only values that have been removed.
        
        Select **Changed** to view only values that have changed.
    8. To compare the use of a specific refinement value, enter the value you want into the Refinement Value field and click **Find**.
        
        For example, enter blue and click **Compare**. Only refinement mappings that contain `blue` appear in the grid.
    9. To manage new redirects, note the green check mark icon in the Existing Redirects column, which represents a previously created redirect (changed/removed).
        
        Rows with existing redirects (icons) are disabled. You can change/add/delete these mappings in the URL Search Refinement Redirects section (see step 5 above).
9. To perform a bulk change after a compare:
    
    There are two types of changes for which you can create redirects: value changes, such as `blue` to `Blue`, and removal.
    
    1. With the changed items showing after a compare, select one or more URL refinement values to change.
    2. Click **Create Redirects**.
    3. Click **OK**.
        
        The new redirects now appear, based on the URL type and enabled refinement selected, in the Search Refinement Redirects section.

![Mapping Change from /Blue/Shoes to /Blue/Shoes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Mapping Change from /Blue/Shoes to /Blue/Shoes

For example, your company recently changed from mapping with initial uppercase to all lower case. The old URL mapping was `/Blue/shoes`. Your company now uses all lower case, and you want to enable the new lowercase character replacement. The new URL mapping is `/blue/shoes`.

To configure a 301 redirect from the old to the new URL, set the _URL Search Replacement_ value to `Blue`, and the _Search Refinement Value_ to `Blue`. This redirect from `/Blue/shoes` to `/blue/shoes`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The `Search Refinement Value` isn't the URL we redirecting to. It's simply an extension for your URL mappings, for example, `'blue' > prefn1=color&prefv1=[Blue]` and `'Blue' (the redirect also pointing to the refinement value) > prefn1=color&prefv1=[Blue]` and a redirect is performed.

To remove the search refinement value completely, set the URL Search Refinement Value to `Blue`\>, and keep the Search Refinement Value empty. This redirects from `/Blue/shoes` to `/shoes`.