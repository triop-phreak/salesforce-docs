---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecf477071fe12447e5369fa98ca645ee7c9cef4bbf5b126d689bb1b88778a33e
title: Host Multi-Framework Apps Securely on the Salesforce App Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_host_multi_framework_apps_on_salesforce_app_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_host_multi_framework_apps_on_salesforce_app_domain.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17cfdfab14c3424289742045fa9e03b5146f18f3aaa018585df5e312869c68d
description: Securely host React and other multi-framework web apps on the salesforce.app domain. Add *.my.salesforce.app to your allowlist to use browser-native isolation that separates third-party dependencies from Lightning Experience and internal Salesforce components. The Salesforce app domain isn't available on Alibaba Cloud or Salesforce Government Cloud.
products:
  - Cross Cloud
release: "262"
---
# Host Multi-Framework Apps Securely on the Salesforce App Domain

Securely host React and other multi-framework web apps on the salesforce.app domain. Add `*.my.salesforce.app` to your allowlist to use browser-native isolation that separates third-party dependencies from Lightning Experience and internal Salesforce components. The Salesforce app domain isn't available on Alibaba Cloud or Salesforce Government Cloud.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This change is available from June 9, 2026.

**How:** From Setup, in the Quick Find box, enter Salesforce Multi-Framework, and then select **React Development with Salesforce Multi-Framework**. If Enable Domain appears, select it and confirm your change. Salesforce automatically provisions the hostname after your app deployment is approved.

For the Salesforce app domain to function correctly, Salesforce Edge Network is also required. See [Salesforce Edge Network](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.domain_name_edge_network.htm).

If your network uses a hostname allowlist, add your org-specific `<mydomain>.my.salesforce.app` hostname. Follow standard My Domain URL formats when creating the hostname.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The hostname is available in 5 to 10 minutes, but provisioning can take up to 24 hours.

#### See Also

- [_Salesforce Multi-Framework Developer Guide_: Configure Your Org for React App Development](https://developer.salesforce.com/docs/platform/multiframework/guide/reactdev-setup.html)
- [_Salesforce Help_: Route My Domain Through Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&language=en_US)
- [_Salesforce Help_: Allow Required Domain](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&language=en_US)