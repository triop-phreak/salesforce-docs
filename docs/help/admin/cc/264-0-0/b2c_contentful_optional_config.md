---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 482460b605ffc30d4bd4c12c8069084b537d2184ff4a24ec696e9e6ca12f342b
title: Perform Optional Contentful Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_contentful_optional_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_optional_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38fad01365eaf577d56c2a8e1055d312de4492a48ce32b8fc8d683af342d051c
description: After you install and connect the Contentful Integration Commerce app, adjust optional settings, such as the Live Preview and Content Retrieval settings. The defaults work for most sites.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Perform Optional Contentful Configurations

After you install and connect the Contentful Integration Commerce app, adjust optional settings, such as the Live Preview and Content Retrieval settings. The defaults work for most sites.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Contentful** | **Configuration**.
2. (Optional) Under **Live Preview**, configure the Live Preview settings.
    1. Enable **Inspector mode** to make editing component properties in Live Preview in Contentful easier.
        
        See [Live Preview](https://www.contentful.com/help/preview/live-preview/) in the Contentful Help Center.
    2. For **Content Editor Origin**, enter the URL of an editor hosted in a specific region, or leave the field blank to select the standard US or EU editor automatically.
        
        To enter a URL, use an HTTPS origin, such as `https://app.eu.contentful.com`, without a path, query, fragment, or credentials. Choose a region to comply with General Data Protection Regulation (GDPR) requirements or if the Contentful server is set up for a specific region. See [Multi-region delivery infrastructure (MRDI)](https://www.contentful.com/developers/docs/platform/mrdi/) in the Contentful Help Center.
3. (Optional) Under **Content Retrieval**, set the Contentful content retrieval options, such as the number of retries, the timeout, and the depth of linked content that’s rendered.