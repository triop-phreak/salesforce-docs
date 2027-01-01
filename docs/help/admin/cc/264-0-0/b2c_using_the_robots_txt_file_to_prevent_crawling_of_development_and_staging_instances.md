---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf9e5c8b1730a0331d3a07bf62a17fbe918b5c8f872c8c41d9044d0a0ae5f69
title: Robots.txt Files for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_the_robots_txt_file_to_prevent_crawling_of_development_and_staging_instances.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_robots_txt_file_to_prevent_crawling_of_development_and_staging_instances.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5abe5d088264358ad057ec13a95a0fac6c24ecca0bcf26e41e29a804eb023b1b
description: When a robot visits a website, such as http://www.yourshophere.com/, it first checks for the robots.txt file and analyzes it to determine if it can index the site. For the robots.txt file to be used by Salesforce B2C Commerce, you must set up your hostname alias.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Robots.txt Files for B2C Commerce

When a robot visits a website, such as `http://www.yourshophere.com/,` it first checks for the robots.txt file and analyzes it to determine if it can index the site. For the robots.txt file to be used by Salesforce B2C Commerce, you must set up your hostname alias.

A robots.txt file tells crawlers which parts of your site they can access. B2C Commerce serves this file to any crawler that requests it, including traditional search engine crawlers such as Googlebot and AI-powered crawlers such as GPTBot, ClaudeBot, and PerplexityBot. Major crawlers honor robots.txt directives, though there can be minor differences in how specific directives are interpreted.

A default robots.txt file is included in the storefront reference application cartridge, in the cartridge/static/default directory. PWA Kit storefronts serve a default robots.txt through their Express server configuration. Robots.txt is delivered as UTF-8 content type.

Here is a sample robots.txt file that prevents all robots from visiting the entire site. This is appropriate for non-production instances such as Staging or Sandbox, where you don't want crawlers indexing your content:

```
User-agent: *
Disallow: /
```

The robot simply looks for a `/robots.txt` URI on your site, where a site is defined as an HTTP server running on a particular host and port number.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Storefront Password Protection only password protects dynamic pages, not access to static content like images. Deploy a robots.txt file if you don't want images or other static content crawled.

## Storefront Password Protection and the Robots.txt File

If Storefront Password Protection is enabled, a robots.txt file is automatically generated and denies access to all static resources for a site. If Storefront Password Protection is disabled, the robots.txt file determines whether content is crawled. Because Storefront Password Protection automatically generates a robots.txt file, it must be disabled before you can specify another type of robots.txt file.

## Ways to Create a Robots.txt File

You can create a robots.txt file in Business Manager, or create one with an external tool such as Google Search Console and upload it to your cartridge. To generate a file in Business Manager, see [Generate a Robots.txt File with Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_a_robots_txt_file.htm&release=264.0.0&type=5 "To create a robots.txt for one or more sites individually, use Business Manager. This robots.txt file is served to any requesting crawlers from the application server. It's stored as a site preference and can be replicated from one instance to another."). To upload an externally created file, see [Upload a Robots.txt File](https://help.salesforce.com/s/articleView?id=cc.b2c_uploading_your_robots_txt_file.htm&release=264.0.0&type=5 "If you choose to create a robots.txt file in an external file, you must upload the file to the correct location on your B2C Commerce server.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The person who creates the robots.txt file must have permissions to turn off Storefront Password Protection and to use the Business Manager Administration module, and permissions to upload code to a cartridge, depending on how you generate the file. If no one in your organization has permissions to turn off Storefront Password Protection, contact Salesforce Support.

## Caching and the Robots.txt File

On a Staging site without caching enabled, changes to the robots.txt file take effect immediately. With caching enabled, a new or changed robots.txt file is served only after the Static Content Cache is invalidated.

#### See Also

- [Generate a Robots.txt File with Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_generating_a_robots_txt_file.htm&release=264.0.0&type=5 "To create a robots.txt for one or more sites individually, use Business Manager. This robots.txt file is served to any requesting crawlers from the application server. It's stored as a site preference and can be replicated from one instance to another.")
- [Assigning a Hostname Alias](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&release=264.0.0&type=5 "A hostname alias is required to create short, meaningful URLs for external search engines to index. Assign at least one hostname alias that is the current hostname on which the B2C Commerce instance is running.")