---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb5b12d1332c5aab8e4ff9e9d211b6a2ebe88025253303d089ed0467121355cb
title: Considerations for Archiving a Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_archive_sites_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_archive_sites_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f878b15550b42d1fed08dbdf85c08551d491fa8262bc8789e3f2e97253eb104b
description: Before you archive a site, consider what types of sites can be archived, and the impact that archiving might have on users.
products:
  - Experiences
release: "264"
---
# Considerations for Archiving a Site

Before you archive a site, consider what types of sites can be archived, and the impact that archiving might have on users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

- You can’t archive these LWR-based site types, even if they’re inactive: Marketing Landing Page sites (LWR sites used to host marketing landing pages) and LWR sites that use Experience Delivery.
- You can only archive inactive sites. If your site is in Preview, you must activate and then deactivate the site before archiving it.
- When you archive a site,
    - The site’s URL is unavailable to all users, including admins.
    - Instead of the site, users see a Site under maintenance page.
    - You can’t access the site’s Experience Builder or Workspaces.
    - The site doesn’t count against your org’s maximum 100 unarchived site limit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note If you decide to unarchive a site keep the following in mind:

- Sites archived for longer than 3 release are out of date and may have unexpected performance when unarchiving.
- To function correctly, unarchived LWR sites must be republished before they get the latest version of the site.