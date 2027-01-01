---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 627fb4420d38fd03c9264f32c5e4b696e95e7e3f8159293ff3ae68496cd7d0e1
title: Page Meta Tags for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_page_meta_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_page_meta_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6fae23740d73bed53134c44d633e6313f2903139b30fdb4d888d0ee8f838020
description: HTML documents use page meta tags to provide structured data about a web page. Meta tags are snippets of text that describe a page’s content. They don't appear on the page itself; they appear in the page’s code. Common tags are title, robots, description, and social tags such as Open Graph tags.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Page Meta Tags for B2C Commerce

HTML documents use page meta tags to provide structured data about a web page. Meta tags are snippets of text that describe a page’s content. They don't appear on the page itself; they appear in the page’s code. Common tags are title, robots, description, and social tags such as Open Graph tags.

This example shows meta tags:

```
<title>Our dresses make you look stunning.</title>
<meta name="keywords" content="dress,stunning,elegant,party-dress,wedding-guest">
<meta name="description" content="Official wedding guest dresser.">
```

Social media elements such as Facebook Open Graph, Twitter Card, and Pinterest Rich Pins help you optimize your site for sharing products and content on Facebook, Twitter, and Pinterest. To define how page elements appear in social streams, configure product pages to include Open Graph metadata for product elements such as title, image, description, price, brand, and Universal Product Code (UPC). When a user likes or shares a product page on a website, social networks collect the open graph data to automatically determine an accurate post title, image, and description.

Search engine crawlers recognize meta elements in web pages. Meta title or page title, and meta description are especially important because they appear on the Search Engine Results Page (SERP) and determine the probability that a customer clicks a search result.

## Meta Title and Page Title

The text that customers see at the top of their browsers on your B2C Commerce storefront. It's important because search engine algorithms set a value on its keyword, which can attract search engine users to the website. Changing the meta tag can significantly improve a page's ranking.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)

Tip Create meta descriptions for each website, especially for the main pages. Unique meta titles and descriptions can increase website traffic because customers are more likely to click them.

## Meta Description

Provides a brief description of the B2C Commerce page that appears on the search engine results page (SERP) each time a user launches a search request and then looks at the SERPs. Beneath the respective link, a short description text appears as a snippet to draw attention to the content and to prompt users to click it.

## Robots Meta Tag

Provides a page-specific approach to controlling how an individual B2C Commerce page is indexed and served to users in search results. The robots meta tag instructs search engines to not show a page in search results. The value of the name attribute (robots) specifies that the directive applies to all crawlers.

Place this meta tag in the <head> section of a page, as shown in this example:

```
<!DOCTYPE html>
            <html>
            <head> <meta name="robots" content="noindex" /> (…) </head>
            <body>(…)</body>
            </html>
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note By default, Googlebot indexes a page and follows links to it, so don't tag pages with content values of INDEX or FOLLOW. However, another function of the robots meta tag is to tell search engine crawlers the links to stop with. If you have too many links going out of your site, the site rating can suffer, and the page rank can drop.

## JSON-LD Structured Data

JSON-LD (JSON for Linked Data) embeds structured product and page data in a page. Search engines and AI answer engines, such as ChatGPT and Perplexity, can then accurately read facts such as product name, price, and availability instead of inferring them from the page's HTML. Structured data improves organic discoverability and can enable rich results, such as product cards and breadcrumbs.

Structured data appears in the page's `<head>` as a `<script type="application/ld+json">` block. B2C Commerce supports a _JSON-LD_ page meta tag type that you define and populate with rules, just as you do for other meta tags. See [JSON-LD (JSON for Linked Data) Tags](https://help.salesforce.com/s/articleView?id=cc.b2c_json_ld_structured_data.htm&release=264.0.0&type=5 "With JSON-LD, you can embed structured product and page data in a B2C Commerce page. Search engines and AI answer engines, such as ChatGPT and Perplexity, can then read facts such as product name, price, and availability directly, instead of inferring them from the page's HTML. Structured data improves organic discoverability, supports answer engine optimization (AEO) and generative engine optimization (GEO), and can enable rich results such as product cards and breadcrumbs.").

## Additional Page Meta Tag Resources

- [SEO Page Meta Tags Overview](https://salesforce.vidyard.com/watch/9uqE591fKqxAFENQLCTUP7): This playlist contains an overview of SEO Page Meta Tags for B2C Commerce, including details on rule syntax and two use case examples.
- [SEO Meta Tag Rules Overview (PDF)](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/SEOMetaTagRules-Overview.pdf): B2C Commerce SEO Meta Tag Rules overview covering definitions, rules, and how to implement.

#### See Also

- [Configure Page Meta Tags in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_page_meta_tags.htm&release=264.0.0&type=5 "Create rule-based page meta tag content for catalogs and libraries. You can create up to 50 definitions for each instance.")