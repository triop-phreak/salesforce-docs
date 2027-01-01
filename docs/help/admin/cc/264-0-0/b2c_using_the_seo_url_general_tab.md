---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 524a703932a6987d00baa4be42b09da99252e0f403b535633ddd48d80b6730bf
title: Use the SEO URL General Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_seo_url_general_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_seo_url_general_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 713827bb646e8e2abfb805695a1780004cbf6baea93f535ad8c79bf8159e56df
description: The B2C Commerce SEO URL General tab provides status information and links to conflict details, letting you handle the conflicts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use the SEO URL General Tab

The B2C Commerce SEO URL General tab provides status information and links to conflict details, letting you handle the conflicts.

Storefront URLs are updated automatically when catalog data, library data, or URL settings are changed on the respective tabs. This job automatically updates your URLs every 3 minutes; or See the changes immediately.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **URL Rules**.
    
    If you see the Search Support Preferences page instead of the URL Rules page General tab, navigate to **Site Preferences** | **Storefront URLs**\> to enable the module.
2. On the URL Rules page, General tab, view the following types of conflicts:
    
    - URL Generation Status
        - Category/Folder: Conflicts that result within your rules
        - Global Conflicts: Conflicts that result when category and folder mappings result in duplicates
        - Content and Product ID names: Conflicts that result from content URLs that contain content IDs that conflict with product IDs.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
            
            Note this report is automatically created when the page opens. The calculation caches and expires after 5 minutes on all instances except Production, where you trigger the calculation manually.
    - URL Search Refinements Status
        - Category/Folder Search Refinements Status: Conflicts that result from your search refinement values
        - Global Conflicts: Conflicts that result from your search refinement delimiter configuration for search refinement values
    
    Global conflicts appear for the following cases:
    
    - Multiple occurring values in different search refinements, for example red as both color and brand
    - Search refinement values containing the delimiters dash and underscore
3. Click a conflict link in the URL Generation Status table to investigate.
    
    This report shows the status of the URL update process and conflicts that were detected and resolved during the last execution of the update process.
    
    A details view opens, showing you information about the conflict and its resolution for each locale.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note To view this information, click the respective tab, for example, Content URLs, and then click **Validate**.
    
    For example, a conflicting URL for content: `customer%20service`, can show the following information:
    
        
    | Type | ID | Locale | Conflicting URL | Resolution |
    | --- | --- | --- | --- | --- |
    | Folder | My Customer Service | default | `customer%20service` | `customer%20service-1` |
    |   | customer-service | default |   | `customer%20service-2` |
    |   | My Customer Service | en\_US |   | `customer%20service-1` |
    |   | customer-service | en\_US |   | `customer%20service-2` |
    
    See [URL Generation and Conflict Resolution](https://help.salesforce.com/s/articleView?id=cc.b2c_url_generation_and_conflict_resolution.htm&release=264.0.0&type=5 "B2C Commerce maintains a directory of pipeline, category, folder, and search refinement URLs in B2C Commerce database. Product and content URLs aren’t contained in this directory, because they’re built dynamically. The URL directory contains a URL endpoint for any pipeline alias, category in the storefront catalog, and folder in the site library for each site locale.").
4. Click a conflict in the URL Search Refinement Status table to investigate.
    
    For category or folder search refinement URLs conflicts, the respective tab opens. For example, the Catalog URLs tab opens, showing the Enabled Category Search Refinement values and conflict counts. For Global conflicts, however, conflict details appear on the General tab.
    
    1. On the respective Catalog URLs or Content URLs tab, click the conflict count value to view conflict details.
    2. A “Conflicting Values for 'Refinement'” section opens showing the conflicts that were detected and resolved during the last execution of the update process.
    3. Configure unique bucket display names and bucket refinement attribute's values across the catalog. Values that are the same as reserved keywords (for example, dw, \_dw or s) result in a conflict.
        
        For example, these are conflicting values for 'refinement color', showing conflicts by locale (default and en\_US):
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">default</td><td class="slds-cell-wrap" style="vertical-align:top;">Refinement Value</td><td class="slds-cell-wrap" style="vertical-align:top;">Resolution</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Black</td><td class="slds-cell-wrap" style="vertical-align:top;">black-1 or black</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">black</td><td class="slds-cell-wrap" style="vertical-align:top;">black-2 or black</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">blacK</td><td class="slds-cell-wrap" style="vertical-align:top;">black-3 or black</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">en-US</td><td class="slds-cell-wrap" style="vertical-align:top;">Refinement Value</td><td class="slds-cell-wrap" style="vertical-align:top;">Resolution</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Black</td><td class="slds-cell-wrap" style="vertical-align:top;">black-1 or black</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">black</td><td class="slds-cell-wrap" style="vertical-align:top;">black-2 or black</td></tr></tbody></table>
    4. Click **Apply** to save your changes.
5. Click a conflict in the xx to investigate.
    
    Related product and content objects within SEO Product and Content URLs are identified with the ID appendix, for example, _www.my-host.com/product-url-path/productOrContentID.html_. Because there is no restriction that product IDs are different from content IDs, there can be unresolvable content resources, because the product resource is preferred. Using this conflict report, quickly identify such conflicts.
6. If you change settings on the Catalog URLs, Content URLs, or Settings tab, and want to see the results immediately:
    1. Click the **General** tab.
    2. Click the **Run Update Now** button.