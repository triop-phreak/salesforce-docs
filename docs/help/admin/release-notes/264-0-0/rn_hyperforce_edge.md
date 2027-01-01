---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76381011d9cc337eddbf3dbc0facdae9e8bf94e4ddf671b7d140f6e5e95f900f
title: Manage Salesforce Edge Network Options from Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_hyperforce_edge.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hyperforce_edge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcab0db3cf69f6dca47710c0505ab94cbdc5c4a3b79f2b70b56fe90b02adf81d
description: Self-service routing options are now available for Salesforce Edge Network through the My Domain Setup page. Also, Regional Routing is available to all Hyperforce orgs globally.
products:
  - Cross Cloud
release: "264"
---
# Manage Salesforce Edge Network Options from Setup

Self-service routing options are now available for Salesforce Edge Network through the My Domain Setup page. Also, Regional Routing is available to all Hyperforce orgs globally.

**Where:** This change applies to Salesforce Edge Network in Lightning Experience and Salesforce Classic in Group, Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Manage Salesforce Edge Network routing without opening a support case. Admins can switch between available routing methods directly from My Domain. Regional Routing—which directs traffic through Salesforce Edge Network locations within your org's region—is now available to all Hyperforce orgs globally, not only orgs in Japan. Global Selective Routing bypasses Middle East network locations, helping customers whose users face firewall-related connectivity issues.

**How:** From Setup, in the Quick Find box, enter My Domain, and then select **My Domain**. Under Routing and Policies, select **Edit**, and then select your preferred routing option. To turn on Global Selective Routing for the first time, contact Salesforce Customer Support. After Salesforce approves your request, you can switch between routing options on the My Domain page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note For customers who practice IP allowlisting, all Hyperforce Edge IP addresses are now unified at [https://ip-ranges.salesforce.com/ip-ranges.json](https://ip-ranges.salesforce.com/ip-ranges.json).

#### See Also

- [_Salesforce Help_: Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&type=5&language=en_US)
- [_Knowledge Article_: Hyperforce IPs to Allow – Sales, Service, Industries, and Tableau Clouds](https://help.salesforce.com/s/articleView?id=003876184&type=1&language=en_US)