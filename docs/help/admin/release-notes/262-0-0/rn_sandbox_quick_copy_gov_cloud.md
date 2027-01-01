---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96c144a262ee70e6bde289cf7f953cb4e66580daa820cc2e78760e04f350f680
title: Quick Create and Quick Clone Are Now Available for Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sandbox_quick_copy_gov_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sandbox_quick_copy_gov_cloud.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b95896b8f793e254c8bc764b9fbac70da06b492fc32752ce514fd6e8b8ed5554
description: With the Quick Create technology, you can create a Full sandbox from a production org hosted on a Hyperforce instance faster than the legacy method. With the Quick Clone technology, you can replicate a Developer, Developer Pro, Partial, or Full sandbox hosted on a Hyperforce instance faster than the legacy method. While performance varies by org, most customers see processing times two to three times faster with Quick Create and Quick Clone than with the legacy methods.
products:
  - Cross Cloud
release: "262"
---
# Quick Create and Quick Clone Are Now Available for Government Cloud

With the Quick Create technology, you can create a Full sandbox from a production org hosted on a Hyperforce instance faster than the legacy method. With the Quick Clone technology, you can replicate a Developer, Developer Pro, Partial, or Full sandbox hosted on a Hyperforce instance faster than the legacy method. While performance varies by org, most customers see processing times two to three times faster with Quick Create and Quick Clone than with the legacy methods.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_important.png)

Important If you’re creating a Full sandbox from a production org hosted on a Hyperforce instance, your sandbox is created using the Quick Create technology by default. If you're cloning a Developer, Developer Pro, Partial, or Full sandbox hosted on a Hyperforce instance, your sandbox is cloned using the Quick Clone technology by default. However, because of resource limitations within the shared infrastructure, sandbox creation or cloning on Hyperforce instances can sometimes fall back to the legacy methods, rather than the faster Quick Create or Quick Clone method.

**Where:** This change applies to Government Cloud.

#### See Also

- [_Salesforce Help_: Create a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&language=en_US)
- [_Salesforce Help_: Clone a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_clone.htm&language=en_US)
- [_Salesforce Help_: Best Practices for Salesforce Sandbox Creation and Refresh Times](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_what_impacts_sandbox_creation_time.htm&language=en_US)