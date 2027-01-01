---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3a0971ed619ee736053ef0130224d57218db7f267a7a2abae9a884e9c70b8b3
title: Create a JSON-LD Page Meta Tag Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_json_ld_page_meta_tag_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_json_ld_page_meta_tag_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9d61196bf45127fcd7dbca16ee3a2255fa92921ceb93592bef552821f8c6345
description: Create a JSON-LD page meta tag definition, add a rule with your Schema.org template, and assign it to add structured data to your B2C Commerce storefront pages.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a JSON-LD Page Meta Tag Rule

Create a JSON-LD page meta tag definition, add a rule with your Schema.org template, and assign it to add structured data to your B2C Commerce storefront pages.

Before you begin:

- Familiarize yourself with the [Schema.org](https://schema.org/Product) vocabulary for the data you want to add, such as `Product`.
- Review the [meta tag rule syntax](https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rule_syntax.htm&release=264.0.0&type=5 "The rule syntax supports the following different operations that are optimized for page meta tag content generation. Also, script operators are not valid for each scope.") for the tokens and operators that you can use, and [JSON-LD Examples by Scope](https://help.salesforce.com/s/articleView?id=cc.b2c_json_ld_examples.htm&release=264.0.0&type=5 "Use these B2C Commerce JSON-LD templates as starting points for each page meta tag scope.") for templates.

A JSON-LD page meta tag is created like any other page meta tag: define the tag, add a rule that supplies the JSON content, and assign the rule. For background, see [JSON-LD Structured Data](https://help.salesforce.com/s/articleView?id=cc.b2c_json_ld_structured_data.htm&release=264.0.0&type=5 "With JSON-LD, you can embed structured product and page data in a B2C Commerce page. Search engines and AI answer engines, such as ChatGPT and Perplexity, can then read facts such as product name, price, and availability directly, instead of inferring them from the page's HTML. Structured data improves organic discoverability, supports answer engine optimization (AEO) and generative engine optimization (GEO), and can enable rich results such as product cards and breadcrumbs.").

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **SEO & Discoverability** | **Page Meta Tag Rules**.
2. Create a JSON-LD page meta tag definition.
    
    1. Click **Add**.
    2. In the Create Page Meta Tag dialog, enter a **Meta Tag ID**, such as product-structured-data.
    3. For **Meta Tag Type**, select **JSON-LD**.
    4. Click **Add**.
        
        The new definition appears in the Page Meta Tags list.
    
    For more about definitions, see [Configure Page Meta Tags](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_page_meta_tags.htm&release=264.0.0&type=5 "Create rule-based page meta tag content for catalogs and libraries. You can create up to 50 definitions for each instance.").
3. On the Page Meta Tag Rules page, click the tile for the scope where you want the structured data, such as **Product Detail Page**.
    
    The scope determines which page context the rule applies to and which objects and tokens are available. For a template and the available data for each scope, see [JSON-LD Examples by Scope](https://help.salesforce.com/s/articleView?id=cc.b2c_json_ld_examples.htm&release=264.0.0&type=5 "Use these B2C Commerce JSON-LD templates as starting points for each page meta tag scope.").
4. Click **New**, and define the rule.
    1. Enter a name for the rule.
    2. Verify that **Scope** is set to the scope that you selected. If not, change it.
    3. For **Meta Tag ID**, select your JSON-LD definition, such as product-structured-data.
    4. Select a locale.
    5. In the rule field, enter your JSON-LD template as multi-line JSON that uses the `${...}` tokens available in the scope.
        
        Each rule can contain up to 4000 characters. For a template for each scope, see [JSON-LD Examples by Scope](https://help.salesforce.com/s/articleView?id=cc.b2c_json_ld_examples.htm&release=264.0.0&type=5 "Use these B2C Commerce JSON-LD templates as starting points for each page meta tag scope."). For the full list of objects and operators, see [Meta Tag Syntax](https://help.salesforce.com/s/articleView?id=cc.b2c_meta_tag_rule_syntax.htm&release=264.0.0&type=5 "The rule syntax supports the following different operations that are optimized for page meta tag content generation. Also, script operators are not valid for each scope.").
        
        To keep the output valid when a value can be missing, provide a fallback with the `ELSE` operator rather than leaving a token that can resolve empty.
    6. Enter a description.
    7. Click **Save**.
        
        B2C Commerce validates that the content is well-formed JSON and adds the rule.
5. To assign the rule, go to the filtered view for the scope, find your rule, and click the number in the **Assignments** column.
6. In the Assignments dialog, select the products, categories, content, or site where you want the structured data, and then click **Select**.
    
    Assignments inherit down the hierarchy, so a rule assigned to a category also applies to the products in that category. It can take up to 30 minutes for a change to finalize.
7. View a storefront page in the assigned scope, and inspect the page source to confirm that the `<script type="application/ld+json">` block contains the resolved content.

When a shopper views a page in the assigned scope, B2C Commerce resolves the rule for that page, replaces the tokens with the page's values, and renders the result in the page `<head>` as a `<script type="application/ld+json">` block.

Keep these considerations in mind when you create JSON-LD rules:

- If the resolved content isn't valid JSON, B2C Commerce omits the JSON-LD block from the page instead of rendering broken markup. A single token that resolves empty can invalidate the block, so use `ELSE` fallbacks for values that can be missing.
- B2C Commerce escapes unsafe characters, such as rendering `<` as `\u003c`, so that the content can't break out of the script block.
- Validate your output with the [Google Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org Validator](https://validator.schema.org). Keep the structured data consistent with the content that shoppers see on the page.