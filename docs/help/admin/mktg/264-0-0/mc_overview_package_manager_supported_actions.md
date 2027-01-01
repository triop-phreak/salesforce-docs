---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55b5c8c52e0d4915a78694a636f062086e9ddade1aba041a0d52aee80071ea8f
title: Package Manager Supported Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_package_manager_supported_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_package_manager_supported_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4999cdf5ba50f767c7d03131548a22201fc80d4266dd83d63ebdc13e82a843f
description: Here are some actions you can take when deploying a packaged solution with Package Manager in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Package Manager Supported Actions

Here are some actions you can take when deploying a packaged solution with Package Manager in Marketing Cloud Engagement.

During deployment, in the Item Validation and Usage section, select an action for each item to be deployed.

- When deploying a package for the first time, you can create or skip each item.
- When updating a package, you can update existing items to the new version or use the previous version.
- When updating a package, you can create or skip new items.
- You can skip an item only if it has no required dependencies or if it’s a dependency of an item that has been skipped or reused.

#### See Also

- [Package Manager Supported Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_pm_supported_objects.htm&release=264.0.0&type=5 "The Package Manager in Marketing Cloud Engagement supports these objects. Packages that contain unsupported objects display errors when packaged or deployed.")