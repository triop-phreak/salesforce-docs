---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 465a4ff89f2f4e26828dffbcf5a39a137829f2808d5fc16a82fb180a42a7272f
title: Migrate a Nonenhanced LWR Commerce Store to a New Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_migrate_nonlwrenhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_migrate_nonlwrenhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c61fceec4a0026d30f4d41884919dfc6224e83de860b688e8669517df6101d
description: Starting in Winter ’24, all new stores are built on enhanced LWR sites. If you have a store built on a nonenhanced LWR site, you can migrate that store to production or to another org.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Migrate a Nonenhanced LWR Commerce Store to a New Salesforce Org

Starting in Winter ’24, all new stores are built on enhanced LWR sites. If you have a store built on a nonenhanced LWR site, you can migrate that store to production or to another org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Deploy a nonenhanced site using MetaData API.
    
    See [Deploy Your Experience Cloud Site with the Metadata API](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/networks_migrating_from_sandbox.htm).
2. Create a store on the new site.
    
    See [Add a B2B Store to an Existing Experience Cloud Site](https://help.salesforce.com/s/articleView?id=commerce.comm_create_store_on_site.htm&release=264.0.0&type=5 "Reuse your Exprerience Cloud site’s domain, settings, branding, and styling to maintain a consistent look and feel. The site template, pages, components, and navigation stay the same. After you add the store, you can design your commerce experience using your commerce pages and components.").
3. To delete the webstore-to-CMS connection for the new store, contact Salesforce Customer Support.
    
    Deleting this connection allows you to import media from a non-enhanced CMS workspace.
4. Create a nonenhanced CMS workspace using the Digital Experiences app.
    
    See [Create a CMS Workspace](https://help.salesforce.com/s/articleView?id=xcloud.cms_cmsworkspace-create.htm&type=5&language=en_US). When you create the workspace, select **CMS Workspace**, not **Enhanced CMS Workspace**.
5. Rebuild your store.
    
    When you import to the new store, select the nonenhanced CMS workspace that you created.