---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f6eb4010105a2cce42abb1bdb799296a34c384dde2ffb2e419584cb17996031
title: Add Custom Pages That Don’t Require Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_custom_unauth_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_custom_unauth_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f896054bfbc5373b984ed933e0745a09e4a756a29b6e1e5c56cd5104c25ac586
description: Within a site, portal, or community created with Experience Cloud, you can have publicly available pages that are accessible without requiring login, making them ideal for landing or marketing pages.
products:
  - Experiences
release: "264"
---
# Add Custom Pages That Don’t Require Login

Within a site, portal, or community created with Experience Cloud, you can have publicly available pages that are accessible without requiring login, making them ideal for landing or marketing pages.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important This topic applies only to sites created with Salesforce Tabs + Visualforce.

Salesforce Tabs + Visualforce sites use Salesforce Sites technology to set a custom domain for your org and a URL prefix for each site created. If you want to further customize your sites beyond what’s available in setup, you can use Salesforce Sites or Site.com to create customized pages.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Salesforce Tabs + Visualforce sites can have a combination of Visualforce and Site.com pages. By default, the pages you create don’t require login, but you can add authenticated pages if needed.

1. Open Experience Workspaces.
2. Click **Administration** | **Pages** and then in the Advanced Customizations area, click either:
    - To create pages that don’t require login or edit out-of-the-box error pages, **Go to Lightning Platform**.
    - To open Site.com Studio, where you can create public, branded pages, **Go to Site.com Studio**. You can also create authenticated pages that require login.
3. After you create a public page in Site.com Studio, you must publish the Site.com site to allow users to access the page.

For more information about creating pages, refer to these resources:

- [Creating Site.com Pages](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_create.htm&type=5&language=en_US)
- [Managing Salesforce Site Visualforce Pages](https://help.salesforce.com/s/articleView?id=platform.sites_site_pages.htm&type=5&language=en_US)
- [Manage Salesforce Sites Standard Pages](https://help.salesforce.com/s/articleView?id=platform.sites_standard_pages.htm&type=5&language=en_US)