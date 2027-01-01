---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a39188fa1db6238c5766c7a1817405b84a2bcf4b68f02a22a8080e88393ee3f
title: Chatter Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2eed70ec5c60ce4812a9a5fa3312e8dfd64346e95a932ca96e8a85ea334811f
description: Use Chatter features such as feeds, profiles, and groups to share information, collaborate, and keep up with the latest updates in your company. Chatter works in accordance with all security and permission settings in your Salesforce organization.
products:
  - Experiences
release: "264"
---
# Chatter Overview

Use Chatter features such as feeds, profiles, and groups to share information, collaborate, and keep up with the latest updates in your company. Chatter works in accordance with all security and permission settings in your Salesforce organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

In Lightning Experience, if you don’t see the Chatter tab, open Chatter from the App Launcher. Most objects in Lightning Experience don't show a Chatter tab unless [Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&type=5&language=en_US) is enabled for the object. The exceptions are Group, Site, and User objects.

Chatter is available on a per-organization basis. Only users within the same Salesforce organization can communicate with each other through Chatter. You can add people outside your company's email domains to use Chatter in your organization. When you add external users to a group that you own or manage, they appear as customer users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note We use “company” and “organization”—or “org”—interchangeably. An organization is a single deployment of Salesforce with a defined set of licensed users. The words “company” and “organization” are used interchangeably in Chatter. For example, let’s say you see “share a file with all Chatter users in your company.” It means you're sharing with everyone who uses Chatter in the org.

Chatter is available to customer users and partner users in Experience Cloud sites. But it’s not available to portal users in partner portals or Customer Portals.

Some third-party browser plug-ins and extensions can interfere with the functionality of Chatter. If you experience malfunctions or inconsistent behavior with Chatter, disable the browser's plug-ins and extensions and try again.

Chatter isn’t supported:

- [In unsupported browsers](https://help.salesforce.com/articleView?err=1&id=getstart_browsers_sfx.htm&language=en_US)
- For external users in Customer Portals or partner portals
- In the Console tab

Posts and comments that users make in Chatter are retained during the entire time that a customer's applicable org remains provisioned. We reserve the right to enforce limits on:

- The number of system-generated tracked feed updates. Currently tracked feed updates that are older than 45 days and have no likes or comments are deleted automatically. The tracked feed updates no longer appear in the feed. However, if auditing is enabled for a tracked field, the audit history for that field is still available.
- The number of email notifications that can be sent per org per hour.

The limits are subject to change. Contact Salesforce for more information.

- **[General Chatter Allocations](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_allocations.htm&release=264.0.0&type=5)**  
    Limits and allocations for Chatter features by edition and browser.
- **[Chatter Limits](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_limits.htm&release=264.0.0&type=5)**  
    Limits for Chatter Plus user licenses.
- **[Chatter Feature Availability](https://help.salesforce.com/s/articleView?id=experience.collab_features_compare.htm&release=264.0.0&type=5)**  
    Let’s compare the Chatter features that are available in Lightning Experience, Salesforce Classic, Experience Builder sites, and the Salesforce mobile app.
- **[Differences Between Chatter in Lightning Experience on Desktop and Mobile](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_diffs_lex_desktop_mobile.htm&release=264.0.0&type=5)**  
    Not every Lightning Experience feature is in the Salesforce mobile app. Find out what’s different in Chatter between desktop and mobile experiences.