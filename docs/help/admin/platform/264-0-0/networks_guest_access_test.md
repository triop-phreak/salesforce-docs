---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77508acb64671d0e445cd52e537b205a4a5101174041609ea1e3eea43d6f8e5f
title: Test Guest User Access in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_guest_access_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_guest_access_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7717314f43578b185f205e77b557e0db02e6a2d84a8b78145ffc5ba65812cad1
description: After you’ve implemented the recommended security settings, take your Experience Cloud site on a test drive to see what guest users see.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Test Guest User Access in Your Experience Cloud Site

After you’ve implemented the recommended security settings, take your Experience Cloud site on a test drive to see what guest users see.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Guest user access only applies to sites created with Experience Cloud. Portals created with the legacy Salesforce portals product don’t have guest user access.

- Access your site using an incognito window to make sure that you’re logged out.
- Browse to each public page to make sure that your guest user has the correct access level.
- Browse to object pages to see what the guest user can see.
- Do a global search in the site for specific records to see a search results page.
- Access the site from a mobile device to see the mobile guest user experience.
- Access direct links to various object detail pages as a guest user to ensure that there’s no access.
- Access \[www.domain.com\]/\[siteprefix\]/sitemap.xml to view what is listed in your sitemap to guest users. The sitemap.xml shows what information is exposed to search engines.