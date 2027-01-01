---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e32be1530ac7d10a286f60b0f91e421d5cad3e314c76bca17b4f9bea7f9e074
title: Use the URL Archive Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_seourls_url_archive_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_seourls_url_archive_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68eaab667ec6b76df7a59e64b44913adbe9a70d985f49608627f27514f79f085
description: The URL Archive redirects out-dated URL mappings to the current URL mapping (as defined in your category and folder URL rules section) on your B2C Commerce Staging and Production instance. When out-dated redirects, initiated by the archive, become obsolete (for example, because a category was deleted or because of ID changes), remove them from the URL archive tab. Search for the URL path or object ID.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use the URL Archive Tab

The URL Archive redirects out-dated URL mappings to the current URL mapping (as defined in your category and folder URL rules section) on your B2C Commerce Staging and Production instance. When out-dated redirects, initiated by the archive, become obsolete (for example, because a category was deleted or because of ID changes), remove them from the URL archive tab. Search for the URL path or object ID.

To get your URL mappings live on your Production instance:

1. Define rules on your Staging instance
2. When ready, replicate it
3. All mappings (which are now live on your Production instance) are added to the archive on your Staging instance.

During the URL replicate process, your URL Archive is also replicated.

For subsequent replications to Production with new mappings, the URL Archive contains the mapping from the prior replication process. With the new mappings, your out-dated mappings are automatically redirected to the new URL mappings.

Use this page to search for (and optionally delete) archived category, folder, and pipeline URLs.

You can also search for and delete mappings that reference no valid category, folder, or pipeline; or are defined in disabled locales.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Rules**.
    
    If you see the Search Support Preferences page instead of the URL Rules page General tab, navigate to **Site Preferences** | **Storefront URLs** to enable the URL Rules module.
2. Click the **URL Archive** tab.
3. With **Simple** selected, search for archived category, folder, and pipeline URLs.
    
    B2C Commerce redirects archived URLs to the URL of the current object.
    
    1. Enter an object ID or part of the URL
        
        Enter the string exactly. Wildcards aren’t supported. Leaving the field blank won’t find any search results. The search is case-sensitive, so if the case isn’t correct, the entry isn't found.
        
        Example 1: searching for an ID containing `ipods`
        
         
        | Search Phrase | Results Found |
        | --- | --- |
        | ipods | Yes |
        | ipod | No |
        | Ipod | No |
        
        Example 2: searching for a URL containing `electronics/ipods`
        
         
        | Search Phrase | Results Found |
        | --- | --- |
        | electronics/ipods | Yes |
        | \*\*, electronics/\*, \*/ipods or \*/\* | No |
        | ElectroniCs/IpodS | No |
    2. Select the target of the URL: **Category**, **Folder**, or **Pipeline**.
    3. Click **Find**.
        
        The search shows results that find the search phrase in any of the categories in the table: archive URL, redirect URL, or object ID.
    4. Check the box for any redirects you want to remove and click **Delete**.
        
        You’re asked to confirm that you want to delete the redirect.
    5. Click **OK** to permanently remove the redirect.
4. With **Cleanup** selected, Search for and delete mappings that reference no valid category, folder, or pipeline; or are defined in disabled locales.
    1. Select the object type: **Category**, **Folder**, or **Pipeline**.
    2. Click **Find Invalid Items**.
    3. From the results, select one or more archived URLs.
    4. Click **Delete**.