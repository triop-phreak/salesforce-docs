---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 736e69f48e8155b53d73e0ef6b547cc9534fd81a7f3c94ff64a609ebeac1eaba
title: URL Generation and Conflict Resolution for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_url_generation_and_conflict_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_url_generation_and_conflict_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4901581d01440d36d40de9099640cf7dbc28d7d31d819d1401fb9c77161fb285
description: B2C Commerce maintains a directory of pipeline, category, folder, and search refinement URLs in B2C Commerce database. Product and content URLs aren’t contained in this directory, because they’re built dynamically. The URL directory contains a URL endpoint for any pipeline alias, category in the storefront catalog, and folder in the site library for each site locale.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# URL Generation and Conflict Resolution for B2C Commerce

B2C Commerce maintains a directory of pipeline, category, folder, and search refinement URLs in B2C Commerce database. Product and content URLs aren’t contained in this directory, because they’re built dynamically. The URL directory contains a URL endpoint for any pipeline alias, category in the storefront catalog, and folder in the site library for each site locale.

The URL generation process makes sure unique URLs within pipelines, categories, and folders for a locale:

- If B2C Commerce finds duplicate category URLs during the URL generation process, it appends an index number to the URL. For example, if the category URL rule is configured to use the category display name, and two categories have the same display name shoes, the first category has the URL shoes-1, and the second category has the URL shoes-2. If a category URL conflicts with a pipeline URL, a global conflict shows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note When you schedule a category, B2C Commerce checks for duplicates at the time you scheduled it. If a scheduled category shares a name with an online category, a conflict shows, even if the two categories aren’t schedule to run concurrently.
- A pipeline alias can only be stored if it doesn't conflict with any other pipeline URL or any category or folder URL currently stored in the URL directory. For example, if there’s a /shipping URL for a folder called shipping, then you can't create a pipeline alias with the URL /shipping.
- Search-Show pipeline: URLs created for the Search-Show pipeline without a category ID and search refinements are supported for search refinement URLs, for example `search/abrand/blue`. This functionality is also available for the `Search-ShowContent` pipeline, for example `searchcontent/history`.

The following example shows Pipeline URLs.

   
| URL Endpoint | Locale | Type | Object ID |
| --- | --- | --- | --- |
| account | default | Pipeline | Account-Show |
| search | default | Pipeline | Search-Show |

The following example shows category URLs.

   
| URL Endpoint | Locale | Type | Object ID |
| --- | --- | --- | --- |
| mens | en\_US | Category | cat123 |
| herren | de\_DE | Category | cat123 |
| mens-clothing-shorts | en\_US | Category | cat456 |
| herren-kleidung-kurzehosen | de\_DE | Category | cat456 |

The following example shows folder URLs.

   
| URL Endpoint | Locale | Type | Object ID |
| --- | --- | --- | --- |
| about | en\_US | Folder | folder\_about |
| about | de\_DE | Folder | folder\_about |

Pipeline, category, and folder URLs generate using a system job on B2C Commerce. The job regenerates the URLs when any of the following changes are made:

- Removing a category/folder
- Adding a category/folder
- Changing site assignment
- Changing the category/folder name or ID
- Changing the category/folder Page URL, Page Description, or Page Keywords
- Changing the category hierarchy (that is, any name shown for the category-path or category-parent variable)
- Changing any attribute value
- Changing locale
- Changing any URL setting, controlling URL mappings

Any of these changes cause a complete regeneration of all pipeline, category, and folder URLs. The URL generation job runs on Staging and Sandboxes only. The job doesn't run on Production. Instead, URLs are replicated to Production along with catalogs and libraries. The job takes about 3 minutes for 50,000 categories/folders.

Product URLs aren’t generated using this job. Only the product/content ID appended to each URL is used to identify the product, and only if the URL has the ending '.html'.

## Search Refinement URLs

When you add search refinement information to the URL path, conflicts can occur with refinement values after URL cleansing (for example, character replacement). B2C Commerce makes these conflicts unique (similar to Category and Folder mappings: adding an index delimited with the configured delimiter). After the platform detects 1000 conflicts, it stops detecting and resolving URL conflicts.

The conflicts area for search refinement URLs shows global conflicts within the current search refinement URL values for the following cases:

- Multiple occurring values in different search refinements, for example `red` as both color and brand.
- Search refinement values containing the delimiters dash "-" and underscore "\_".