---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77e8c1c0da39a19b51b2e8ecdc62356d3751d099dc5ee77c2799aca6f9808c77
title: Create Page Meta Tag Rules for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_page_meta_tag_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_page_meta_tag_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f80befb68cd4bd949b4e6906b4ae06fc8409ae2a9ece87aaefedfabc54fa9b6
description: Using static and dynamic elements, define meta tags with a rule-based approach to create unique meta tag content and increase the SEO value across pages, products, and URLs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Page Meta Tag Rules for B2C Commerce

Using static and dynamic elements, define meta tags with a rule-based approach to create unique meta tag content and increase the SEO value across pages, products, and URLs.

The rules B2C Commerce uses to generate meta tags inherit via a [lookup order](https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rules.htm&release=264.0.0&type=5 "Page meta tags are used in HTML documents to provide structured data about a web page. Depending on your requirements and integrations, manage your content to provide meaningful data for those tags. B2C Commerce provides a rule-based solution that enables you to generate and manage the corresponding content for your storefront.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **Page Meta Tag Rules**.
2. To see a filtered view of all current meta tags within a scope, click the scope title, or the number in the middle of the scope tile.
    
    Scope defines the context in which the page meta page rule is evaluated. Each scope supports a specific list of operators. For example, Product scope defines rules for the product details page context.
    
    To switch between scopes from the filtered view, use the scope dropdown on the left or change the filter view settings on the right.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note To create a tag for a scope from the Page Meta Tag Rules homepage, click **New** on any tile.
3. Click **New**.
    1. Name the meta tag.
    2. Verify that the scope is correct. If not, change the scope.
    3. Select a Meta Tag ID.
    4. Choose a locale.
    5. Enter the meta tag rules following the [meta tag rule syntax](https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rule_syntax.htm&release=264.0.0&type=5 "The rule syntax supports the following different operations that are optimized for page meta tag content generation. Also, script operators are not valid for each scope.").
        
        Each rule can contain up to 4000 characters.
    6. Enter a description.
    7. Click **Save**.
        
        The meta tag entry is now added. Refresh the Page Meta Tag Rules homepage.
4. To assign a meta tag, navigate to the respective filtered scope view.
5. Find the meta tag in the list and click the number in the Assignments column.
    
    To delete or edit a meta tag entry, click the dropdown icon for that meta tag.
6. Select an Assignment in the Assignments dialog.
    
    Be as broad or detailed as you want. All children inherit the assigned rules.
7. To save, click **Select**.
    
    No index rebuild is necessary to apply, but it can take up to 30 minutes to finalize.