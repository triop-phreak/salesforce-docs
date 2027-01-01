---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b04d05430f7296f3d3eee30adb3f3cad38fd32f49529f2344c7c4ff2d7afa8fd
title: Configure Page Meta Tags in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_page_meta_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_page_meta_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e8a31d2a2f04b80e4b85b4df2fc66b23a0189f2c1bca757b26c402cfda9b32a
description: Create rule-based page meta tag content for catalogs and libraries. You can create up to 50 definitions for each instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Page Meta Tags in B2C Commerce

Create rule-based page meta tag content for catalogs and libraries. You can create up to 50 definitions for each instance.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **SEO & Discoverability** | **Page Meta Tag Rules**.
3. Click **Meta Tag Definitions**.
4. Click **New**.
5. Configure your meta tag’s basic information.
    1. Enter an ID.
        
        Start your ID with a letter followed by letters, digits, hyphens, underscores, colons, or periods. The maximum length is 100 characters.
    2. Select a type.
        
        You can select Title only if the ID is title.
        
        A JSON-LD type tag outputs Schema.org structured data in a `<script type="application/ld+json">` block. When you create a rule for a JSON-LD definition, the rule editor preserves line breaks and indentation. When you save the rule, B2C Commerce validates that the content is well-formed JSON. See [Create a JSON-LD Page Meta Tag Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_json_ld_page_meta_tag_rules.htm&release=264.0.0&type=5 "Create a JSON-LD page meta tag definition, add a rule with your Schema.org template, and assign it to add structured data to your B2C Commerce storefront pages.").
    3. Click **Save**.

Create a [page meta tag rule](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_page_meta_tag_rules.htm&release=264.0.0&type=5 "Using static and dynamic elements, define meta tags with a rule-based approach to create unique meta tag content and increase the SEO value across pages, products, and URLs.").

#### See Also

- [Page Meta Tags for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_page_meta_tags.htm&release=264.0.0&type=5 "HTML documents use page meta tags to provide structured data about a web page. Meta tags are snippets of text that describe a page’s content. They don't appear on the page itself; they appear in the page’s code. Common tags are title, robots, description, and social tags such as Open Graph tags.")