---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a2bd094d3ceb1b23f5641248563ad3e09bc0bc2e8e5c4be339db7c9ee754f3
title: Assign a B2C Commerce Catalog to a Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assigning_catalogs_to_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assigning_catalogs_to_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8409b7575438e8a3c8e506ed8ca7769bee4b4c93d2c3ec510023ab3717a90ac
description: Assign a catalog to a site. Each site supports only one catalog at a time.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign a B2C Commerce Catalog to a Site

Assign a catalog to a site. Each site supports only one catalog at a time.

Assigning a catalog to a site automatically unassigns the site's previous catalog. If you later unassign a catalog, you must manually assign a new one. The site doesn't get a replacement automatically.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Click **Edit** for the catalog you want to manage.
3. Click the **Site Assignments** tab.
4. Select the sites that you want to assign this catalog to and click **Apply**.
    
    Assigning a catalog to a site makes the catalog's category structure the storefront's navigation structure. If you want the catalog's products to appear in search results, rebuild the product search index. See [Generate Search Indexes](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_search_indexes.htm&release=264.0.0&type=5 "In B2C Commerce Business Manager you can create stop words and synonyms, modify guided search ranking, view statistics, view index documents along with their indexed fields, and rebuild indexes. You can also manage the capabilities of full text search indexes.").

#### See Also

- [Manage B2C Commerce Catalogs](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_catalogs.htm&release=264.0.0&type=5 "Use B2C Commerce Business Manager to create catalogs, edit their configuration, and assign them to the sites where you want them to appear. You can assign a catalog to multiple sites, but each site can have only one catalog at a time. If you assign a different catalog to a site, it replaces that site's previous catalog.")